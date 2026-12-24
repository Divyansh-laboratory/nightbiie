import type { Instrumentation } from "next"

export function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    // Start the server-side PostHog client (and its uncaught exception handlers) at boot
    void import("./lib/posthog-server").then(({ getPostHogClient }) => getPostHogClient())
  }
}

// Next.js calls this when a Server Component, Route Handler, or Server Action throws
export const onRequestError: Instrumentation.onRequestError = async (error, request) => {
  if (process.env.NEXT_RUNTIME !== "nodejs") return

  try {
    const { getPostHogClient } = await import("./lib/posthog-server")
    const posthog = getPostHogClient()
    if (!posthog) return

    // Link the error to the browser's PostHog person when its cookie is present
    let distinctId: string | undefined
    const cookieHeader = request.headers["cookie"]
    const cookies = Array.isArray(cookieHeader) ? cookieHeader.join("; ") : cookieHeader
    const match = cookies?.match(/ph_phc_[^=]*_posthog=([^;]+)/)
    if (match) {
      try {
        distinctId = JSON.parse(decodeURIComponent(match[1])).distinct_id
      } catch {
        // Ignore a malformed PostHog cookie and capture the error without a person
      }
    }

    await posthog.captureExceptionImmediate(error, {
      distinctId,
      properties: { path: request.path, method: request.method },
    })
  } catch {
    // Error reporting must never break the request
  }
}
