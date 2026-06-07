import * as Sentry from "@sentry/nextjs";

export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    await import("../sentry.server.config");
    const { logger } = await import("@/lib/logger");
    logger.info(
      { nodeEnv: process.env.NODE_ENV, runtime: process.env.NEXT_RUNTIME },
      "server starting",
    );
  }

  if (process.env.NEXT_RUNTIME === "edge") {
    await import("../sentry.edge.config");
  }
}

export const onRequestError = Sentry.captureRequestError;
