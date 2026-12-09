FROM golang:1.27.4-alpine AS build
WORKDIR /src
COPY go.mod go.sum ./
RUN go mod download
COPY . .
RUN CGO_ENABLED=0 go build -trimpath -ldflags="-s -w" -o /out/praxis-llm-usage ./cmd/runtime

FROM alpine:3.22
RUN addgroup -S praxis && adduser -S -G praxis praxis
WORKDIR /app
COPY --from=build /out/praxis-llm-usage /usr/local/bin/praxis-llm-usage
RUN mkdir -p /app/data /var/lib/praxis-llm-usage \
    && chown -R praxis:praxis /app /var/lib/praxis-llm-usage
USER praxis
EXPOSE 31941
ENTRYPOINT ["/usr/local/bin/praxis-llm-usage"]
