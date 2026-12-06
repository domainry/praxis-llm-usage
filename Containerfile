FROM golang:1.26-alpine AS build
WORKDIR /src
COPY go.mod go.sum ./
RUN go mod download
COPY . .
RUN CGO_ENABLED=0 go build -trimpath -ldflags="-s -w" -o /out/domainry-usage .

FROM alpine:3.22
RUN addgroup -S domainry && adduser -S -G domainry domainry
WORKDIR /app
COPY --from=build /out/domainry-usage /usr/local/bin/domainry-usage
RUN mkdir -p /app/data /app/config /var/lib/domainry-usage \
    && chown -R domainry:domainry /app /var/lib/domainry-usage
USER domainry
EXPOSE 31941
ENTRYPOINT ["/usr/local/bin/domainry-usage"]
