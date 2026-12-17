package composition

import (
	"context"
	"errors"
	"log/slog"
	"net"
	"net/http"
	"os/signal"
	"syscall"
	"time"

	"github.com/domainry/praxis-llm-usage/internal/composition/serviceprincipal"
	"github.com/domainry/praxis-llm-usage/internal/httpapi/tracecontext"
	"github.com/domainry/praxis-llm-usage/internal/observability"
)

const servicePort = "31941"

func Run(options Options) error {
	verifier, err := serviceprincipal.Open(options.ServicePrincipal)
	if err != nil {
		return err
	}
	runtime, err := buildWithOptions(context.Background(), options, verifier, verifier)
	if err != nil {
		return err
	}
	defer runtime.Close()
	server := &http.Server{
		Addr: net.JoinHostPort(options.BindHost, servicePort), Handler: observability.WrapHTTP("praxis-llm-usage", tracecontext.WrapW3CTraceparent(runtime.Handler)),
		ReadHeaderTimeout: 5 * time.Second, ReadTimeout: 10 * time.Second,
		WriteTimeout: 10 * time.Second, IdleTimeout: 60 * time.Second, MaxHeaderBytes: 32 << 10,
	}
	shutdownContext, stop := signal.NotifyContext(context.Background(), syscall.SIGINT, syscall.SIGTERM)
	defer stop()
	go func() {
		<-shutdownContext.Done()
		ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
		defer cancel()
		_ = server.Shutdown(ctx)
	}()
	slog.Info("praxis-llm-usage listening", "address", server.Addr)
	if err := server.ListenAndServe(); err != nil && !errors.Is(err, http.ErrServerClosed) {
		return err
	}
	return nil
}
