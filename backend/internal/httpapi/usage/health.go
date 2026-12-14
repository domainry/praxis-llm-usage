package usage

import (
	"context"
	"net/http"

	"github.com/domainry/domainry-foundation/httpresponse"
)

const contractVersion = "praxis-llm-usage-health-v1"

func NewHealth(ready func(context.Context) error) http.Handler {
	mux := http.NewServeMux()
	mux.HandleFunc("GET /live", func(response http.ResponseWriter, _ *http.Request) {
		writeHealth(response, http.StatusOK, map[string]string{"status": "live", "contract": contractVersion})
	})
	mux.HandleFunc("GET /ready", func(response http.ResponseWriter, request *http.Request) {
		if ready == nil || ready(request.Context()) != nil {
			httpresponse.WriteError(response, request, httpresponse.Failure{Status: http.StatusServiceUnavailable, Code: "usage.not_ready", Message: "not_ready"})
			return
		}
		writeHealth(response, http.StatusOK, map[string]string{"status": "ready", "contract": contractVersion})
	})
	return http.HandlerFunc(func(response http.ResponseWriter, request *http.Request) {
		setSecurityHeaders(response)
		mux.ServeHTTP(response, request)
	})
}

func setSecurityHeaders(response http.ResponseWriter) {
	response.Header().Set("Cache-Control", "no-store")
	response.Header().Set("Content-Security-Policy", "default-src 'none'; frame-ancestors 'none'; base-uri 'none'")
	response.Header().Set("Referrer-Policy", "no-referrer")
	response.Header().Set("X-Content-Type-Options", "nosniff")
}

func writeHealth(response http.ResponseWriter, status int, value any) {
	httpresponse.WriteJSON(response, status, value)
}
