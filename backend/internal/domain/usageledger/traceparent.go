package usageledger

import (
	"context"
	"strings"
)

type traceparentContextKey struct{}
type tracestateContextKey struct{}

type TraceContext struct {
	TraceID string
	SpanID  string
	Flags   string
}

func (value TraceContext) String() string {
	return "00-" + value.TraceID + "-" + value.SpanID + "-" + value.Flags
}

type traceparentHeader string

func (header traceparentHeader) hasVersionPrefix() bool {
	return len(header) == 55 && header[0] == '0' && header[1] == '0'
}

func (header traceparentHeader) hasFieldSeparators() bool {
	return header[2] == '-' && header[35] == '-' && header[52] == '-'
}

func (header traceparentHeader) hasValidFormat() bool {
	return header.hasVersionPrefix() && header.hasFieldSeparators()
}

type hexByte byte

func (value hexByte) isDecimalDigit() bool {
	return value >= '0' && value <= '9'
}

func (value hexByte) isLowerHexLetter() bool {
	return value >= 'a' && value <= 'f'
}

func (value hexByte) isLowerHex() bool {
	return value.isDecimalDigit() || value.isLowerHexLetter()
}

func ParseTraceparent(raw string) (TraceContext, bool) {
	header := traceparentHeader(strings.TrimSpace(raw))
	if !header.hasValidFormat() {
		return TraceContext{}, false
	}
	traceID := string(header[3:35])
	spanID := string(header[36:52])
	flags := string(header[53:55])
	if !isLowerHexNonZero(traceID) || !isLowerHexNonZero(spanID) || !isLowerHex(flags) {
		return TraceContext{}, false
	}
	return TraceContext{TraceID: traceID, SpanID: spanID, Flags: flags}, true
}

func ValidTraceparent(raw string) bool {
	_, ok := ParseTraceparent(raw)
	return ok
}

func NormalizeTraceparent(raw string) string {
	parsed, ok := ParseTraceparent(raw)
	if !ok {
		return ""
	}
	return parsed.String()
}

func WithTraceparent(ctx context.Context, raw string) context.Context {
	if ctx == nil {
		return nil
	}
	normalized := NormalizeTraceparent(raw)
	if normalized == "" {
		return ctx
	}
	return context.WithValue(ctx, traceparentContextKey{}, normalized)
}

func TraceparentFromContext(ctx context.Context) string {
	if ctx == nil {
		return ""
	}
	value, _ := ctx.Value(traceparentContextKey{}).(string)
	return NormalizeTraceparent(value)
}

func WithTracestate(ctx context.Context, raw string) context.Context {
	if ctx == nil {
		return nil
	}
	trimmed := strings.TrimSpace(raw)
	if trimmed == "" || len(trimmed) > 512 || strings.ContainsAny(trimmed, "\r\n\x00") {
		return ctx
	}
	return context.WithValue(ctx, tracestateContextKey{}, trimmed)
}

func TracestateFromContext(ctx context.Context) string {
	if ctx == nil {
		return ""
	}
	value, _ := ctx.Value(tracestateContextKey{}).(string)
	return value
}

func isLowerHex(value string) bool {
	if value == "" {
		return false
	}
	for i := 0; i < len(value); i++ {
		if !hexByte(value[i]).isLowerHex() {
			return false
		}
	}
	return true
}

func isLowerHexNonZero(value string) bool {
	if !isLowerHex(value) {
		return false
	}
	for i := 0; i < len(value); i++ {
		if value[i] != '0' {
			return true
		}
	}
	return false
}
