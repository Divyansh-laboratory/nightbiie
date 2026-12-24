import { SeverityNumber, type Logger } from '@opentelemetry/api-logs';
import { OTLPLogExporter } from '@opentelemetry/exporter-logs-otlp-http';
import { resourceFromAttributes } from '@opentelemetry/resources';
import { BatchLogRecordProcessor, LoggerProvider } from '@opentelemetry/sdk-logs';

/**
 * Dedicated PostHog log exporter. Only lines emitted through `postHogLogger()` are
 * sent to PostHog Logs — the app's existing console output is NOT exported.
 *
 * The logger comes from the LoggerProvider built here (not the global `logs` API), so
 * it works regardless of OpenTelemetry package versions elsewhere in the app.
 */

let provider: LoggerProvider | null = null;
let logger: Logger | null = null;
let hasWarnedMissingToken = false;

function getProvider(): LoggerProvider | null {
  if (provider) return provider;

  const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN?.trim();
  if (!token) {
    if (!hasWarnedMissingToken && process.env.NODE_ENV !== 'production') {
      hasWarnedMissingToken = true;
      console.warn(
        'NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN is configured',
      );
    }
    return null;
  }

  const host = (process.env.NEXT_PUBLIC_POSTHOG_HOST?.trim() || 'https://us.i.posthog.com').replace(/\/+$/, '');

  provider = new LoggerProvider({
    resource: resourceFromAttributes({ 'service.name': 'nightbite' }),
    processors: [
      new BatchLogRecordProcessor({
        exporter: new OTLPLogExporter({
          url: `${host}/i/v1/logs`,
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
          timeoutMillis: 2000,
        }),
      }),
    ],
  });
  return provider;
}

type Attributes = Record<string, string | number | boolean>;

function emit(severityNumber: SeverityNumber, severityText: string, body: string, attributes?: Attributes) {
  try {
    const p = getProvider();
    if (!p) return;
    logger ??= p.getLogger('nightbite-waitlist');
    logger.emit({ body, severityNumber, severityText, attributes });
  } catch {
    // Logging must never break the request
  }
}

export const postHogLog = {
  info: (body: string, attributes?: Attributes) => emit(SeverityNumber.INFO, 'INFO', body, attributes),
  warn: (body: string, attributes?: Attributes) => emit(SeverityNumber.WARN, 'WARN', body, attributes),
  error: (body: string, attributes?: Attributes) => emit(SeverityNumber.ERROR, 'ERROR', body, attributes),
};

/** Send any buffered log lines. Call after the response (e.g. inside `after()`); never await it before serving. */
export async function flushPostHogLogs(): Promise<void> {
  try {
    await provider?.forceFlush();
  } catch {
    // Delivery problems must never surface to the app
  }
}
