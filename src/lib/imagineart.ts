/** Server-side ImagineArt image generation. Never import this module in a Client Component. */

const API_BASE_URL = "https://api.imagine.art/v1";
const DEFAULT_TIMEOUT_MS = 120_000;
const POLL_INTERVAL_MS = 2_000;
const REQUEST_TIMEOUT_MS = 15_000;

interface ImagineArtImage {
  url: string;
}

interface ImagineArtPayload {
  status?: string;
  code?: number;
  message?: string;
  error?: string;
  data?: {
    id?: string;
    status?: string;
    message?: string;
    images?: Array<ImagineArtImage | string>;
  };
}

export class ImagineArtError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly code?: number,
    readonly retryAfterSeconds?: number
  ) {
    super(message);
    this.name = "ImagineArtError";
  }
}

function getApiKey(): string {
  const key = process.env.IMAGINE_API_KEY?.trim();
  if (!key) {
    throw new ImagineArtError(
      "ImagineArt is not configured. Add IMAGINE_API_KEY to .env.local and restart the app.",
      503
    );
  }
  return key;
}

function parseRetryAfter(value: string | null): number | undefined {
  if (!value) return undefined;
  const seconds = Number(value);
  if (Number.isFinite(seconds)) return Math.max(0, seconds);
  const dateMs = Date.parse(value);
  return Number.isNaN(dateMs) ? undefined : Math.max(0, (dateMs - Date.now()) / 1000);
}

function errorForResponse(
  status: number,
  payload: ImagineArtPayload,
  retryAfterSeconds?: number
): ImagineArtError {
  const errorStatus = status >= 400 ? status : 502;
  const message = payload.message ?? payload.data?.message ?? payload.error;
  if (errorStatus === 401) {
    return new ImagineArtError("ImagineArt rejected the API key. Check or replace IMAGINE_API_KEY.", errorStatus, payload.code);
  }
  if (errorStatus === 402) {
    return new ImagineArtError("ImagineArt has no available credits for this request.", errorStatus, payload.code);
  }
  if (errorStatus === 429) {
    const wait = retryAfterSeconds === undefined ? "the indicated wait" : `${Math.ceil(retryAfterSeconds)} seconds`;
    return new ImagineArtError(`ImagineArt rate limit reached. Retry after ${wait}.`, errorStatus, payload.code, retryAfterSeconds);
  }
  return new ImagineArtError(message || `ImagineArt request failed (${errorStatus}).`, errorStatus, payload.code, retryAfterSeconds);
}

async function requestImagineArt(
  path: string,
  init: RequestInit,
  deadline: number
): Promise<ImagineArtPayload> {
  const remainingMs = deadline - Date.now();
  if (remainingMs <= 0) {
    throw new ImagineArtError("Image generation timed out before ImagineArt finished.", 504);
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), Math.min(REQUEST_TIMEOUT_MS, remainingMs));
  try {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      ...init,
      headers: {
        Authorization: `Bearer ${getApiKey()}`,
        ...init.headers,
      },
      signal: controller.signal,
      cache: "no-store",
    });
    const retryAfterSeconds = parseRetryAfter(response.headers.get("Retry-After"));
    const payload = (await response.json().catch(() => ({}))) as ImagineArtPayload;
    if (!response.ok || payload.status === "error") {
      throw errorForResponse(response.status, payload, retryAfterSeconds);
    }
    return payload;
  } catch (error) {
    if (error instanceof ImagineArtError) throw error;
    if (controller.signal.aborted) {
      throw new ImagineArtError("The ImagineArt request timed out. Please try again.", 504);
    }
    throw new ImagineArtError("Could not reach ImagineArt. Check the connection and try again.", 502);
  } finally {
    clearTimeout(timeout);
  }
}

function wait(ms: number, deadline: number): Promise<void> {
  const remainingMs = deadline - Date.now();
  if (remainingMs <= 0) {
    return Promise.reject(new ImagineArtError("Image generation timed out before ImagineArt finished.", 504));
  }
  return new Promise((resolve) => setTimeout(resolve, Math.min(ms, remainingMs)));
}

/** Generate an image, wait for completion, and return the provider's image URLs. */
export async function generateImage(prompt: string): Promise<string[]> {
  const normalizedPrompt = prompt.trim();
  if (!normalizedPrompt) throw new ImagineArtError("Enter a prompt to generate an image.", 400);
  if (normalizedPrompt.length > 2_000) {
    throw new ImagineArtError("The prompt must be 2,000 characters or fewer.", 400);
  }

  const deadline = Date.now() + DEFAULT_TIMEOUT_MS;
  let started: ImagineArtPayload;
  while (true) {
    try {
      started = await requestImagineArt(
        "/image/generate",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            model: "imagineart-1.5-pro",
            input: { prompt: normalizedPrompt, aspect_ratio: "1:1" },
          }),
        },
        deadline
      );
      break;
    } catch (error) {
      if (error instanceof ImagineArtError && error.status === 429) {
        await wait(Math.max(POLL_INTERVAL_MS, (error.retryAfterSeconds ?? 2) * 1_000), deadline);
        continue;
      }
      throw error;
    }
  }

  const generationId = started.data?.id;
  if (!generationId) {
    throw new ImagineArtError("ImagineArt accepted the request but did not return a generation ID.", 502);
  }

  while (Date.now() < deadline) {
    await wait(POLL_INTERVAL_MS, deadline);
    let result: ImagineArtPayload;
    try {
      result = await requestImagineArt(
        `/generations/${encodeURIComponent(generationId)}/status`,
        { method: "GET" },
        deadline
      );
    } catch (error) {
      if (error instanceof ImagineArtError && error.status === 429) {
        await wait(Math.max(POLL_INTERVAL_MS, (error.retryAfterSeconds ?? 2) * 1_000), deadline);
        continue;
      }
      throw error;
    }

    const status = result.data?.status;
    if (status === "failed") {
      throw new ImagineArtError(result.data?.message || "ImagineArt could not generate this image.", 502);
    }
    if (status === "completed") {
      const urls = (result.data?.images ?? [])
        .map((image) => (typeof image === "string" ? image : image.url))
        .filter(Boolean);
      if (urls.length === 0) {
        throw new ImagineArtError("ImagineArt finished without returning an image URL.", 502);
      }
      return urls;
    }
  }

  throw new ImagineArtError("Image generation timed out after two minutes.", 504);
}
