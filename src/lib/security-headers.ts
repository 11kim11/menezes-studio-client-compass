// HTTP security headers applied to every response by src/server.ts.
//
// Lovable shows the app inside its editor on preview hosts (and injects its own
// tooling there), so the strict Content-Security-Policy and the clickjacking
// lock apply only on the public site. The baseline headers apply everywhere.

const PREVIEW_SUFFIXES = [".lovable.app", ".gpt-eng.com", ".gptengineer.run"];
const LIVE_PREVIEW_SUFFIXES = [".lovableproject.com", ".lovableproject-dev.com"];
const STATIC_PREVIEW_LABEL = /^(?:id-preview|preview)(?:-[a-z0-9]+)?--.+$/;
const LIVE_PREVIEW_LABEL = /^live--[0-9a-f-]{36}(?:-thr[_-][a-z0-9]+)?$/;
const DEV_PROJECT_LABEL = /^project--[0-9a-f-]{36}-dev$/;

export function isLocalHost(hostname: string): boolean {
  const host = hostname.toLowerCase();
  return host === "localhost" || host === "127.0.0.1" || host === "[::1]" || host === "0.0.0.0";
}

export function isPreviewHost(hostname: string): boolean {
  const host = hostname.toLowerCase();
  if (LIVE_PREVIEW_SUFFIXES.some((suffix) => host.endsWith(suffix))) return true;
  if (!PREVIEW_SUFFIXES.some((suffix) => host.endsWith(suffix))) return false;
  const first = host.split(".")[0] ?? "";
  return (
    STATIC_PREVIEW_LABEL.test(first) || LIVE_PREVIEW_LABEL.test(first) || DEV_PROJECT_LABEL.test(first)
  );
}

const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  // TanStack Start hydrates through inline scripts; no third-party script hosts.
  "script-src 'self' 'unsafe-inline' https://*.lovable.app https://*.lovable.dev",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  "connect-src 'self' https://*.lovable.app https://*.lovable.dev",
  "frame-src 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

export function securityHeaders(hostname: string, protocol: string): Record<string, string> {
  const headers: Record<string, string> = {
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
    "Cross-Origin-Opener-Policy": "same-origin-allow-popups",
  };

  if (isLocalHost(hostname)) return headers;

  if (protocol === "https:") {
    headers["Strict-Transport-Security"] = "max-age=31536000; includeSubDomains";
  }

  if (!isPreviewHost(hostname)) {
    headers["Content-Security-Policy"] = CONTENT_SECURITY_POLICY;
    headers["X-Frame-Options"] = "DENY";
  }

  return headers;
}

export function withSecurityHeaders(request: Request, response: Response): Response {
  let url: URL;
  try {
    url = new URL(request.url);
  } catch {
    return response;
  }
  const secured = new Response(response.body, response);
  for (const [name, value] of Object.entries(securityHeaders(url.hostname, url.protocol))) {
    if (!secured.headers.has(name)) secured.headers.set(name, value);
  }
  return secured;
}
