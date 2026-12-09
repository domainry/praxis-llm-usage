package main

import (
	"context"
	"errors"
	"log/slog"
	"net"
	"net/http"
	"os"
	"os/signal"
	"syscall"
	"time"

	"github.com/domainry/praxis-llm-usage/internal/composition"
)

const servicePort = "31941"

func main() {
	if err := run(); err != nil {
		slog.Error("praxis-llm-usage stopped", "error", err)
		os.Exit(1)
	}
}

func run() error {
	runtime, err := composition.Build(context.Background())
	if err != nil {
		return err
	}
	defer runtime.Close()
	server := &http.Server{
		Addr:              net.JoinHostPort(composition.BindHost(), servicePort),
		Handler:           runtime.Handler,
		ReadHeaderTimeout: 5 * time.Second,
		ReadTimeout:       10 * time.Second,
		WriteTimeout:      10 * time.Second,
		IdleTimeout:       60 * time.Second,
		MaxHeaderBytes:    32 << 10,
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
