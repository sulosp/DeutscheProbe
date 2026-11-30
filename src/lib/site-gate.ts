export const GATE_COOKIE = "dp_zugang";
export const GATE_MAX_AGE_SECONDS = 60 * 60 * 24 * 30;

const TOKEN_VERSION = 1;

type Payload = { v: number; exp: number };

let warned = false;

export function sitePasswordConfigured() {
  return typeof process.env.SITE_PASSWORD === "string" && process.env.SITE_PASSWORD.length > 0;
}

export function warnIfGateClosed() {
  if (sitePasswordConfigured() || warned) return;
  warned = true;
  console.warn("SITE_PASSWORD ist nicht gesetzt. Der Seitenzugang bleibt geschlossen.");
}

export function gateCookieOptions() {
  return {
    httpOnly: true,
    secure: true,
    sameSite: "lax" as const,
    path: "/",
    maxAge: GATE_MAX_AGE_SECONDS,
  };
}

function encoder() {
  return new TextEncoder();
}

function asBuffer(bytes: Uint8Array): ArrayBuffer {
  return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer;
}

function bytesToBase64Url(bytes: Uint8Array) {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", "");
}

function base64UrlToBytes(value: string) {
  try {
    const padded = value.replaceAll("-", "+").replaceAll("_", "/");
    const pad = padded.length % 4 === 0 ? "" : "=".repeat(4 - (padded.length % 4));
    const binary = atob(padded + pad);
    const bytes = new Uint8Array(binary.length);
    for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index);
    return bytes;
  } catch {
    return null;
  }
}

function constantTimeEqual(left: Uint8Array, right: Uint8Array) {
  const length = Math.max(left.length, right.length);
  let diff = left.length === right.length ? 0 : 1;
  for (let index = 0; index < length; index += 1) {
    diff |= (left[index] ?? 0) ^ (right[index] ?? 0);
  }
  return diff === 0;
}

async function sha256(text: string) {
  const digest = await crypto.subtle.digest("SHA-256", encoder().encode(text));
  return new Uint8Array(digest);
}

async function hmacKeyBytes() {
  const secret = process.env.SITE_GATE_SECRET?.trim();
  if (secret) return sha256(`deutscheprobe-gate-secret:v1:${secret}`);
  const password = process.env.SITE_PASSWORD;
  if (password && password.length > 0) return sha256(`deutscheprobe-gate-from-password:v1:${password}`);
  return null;
}

async function importHmac(raw: Uint8Array) {
  return crypto.subtle.importKey("raw", asBuffer(raw), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
}

async function hmac(key: CryptoKey, value: string) {
  const signature = await crypto.subtle.sign("HMAC", key, encoder().encode(value));
  return new Uint8Array(signature);
}

export async function passwordMatches(input: string) {
  const expected = process.env.SITE_PASSWORD;
  if (!expected) {
    warnIfGateClosed();
    return false;
  }
  const key = await importHmac(encoder().encode("deutscheprobe-password-compare"));
  const [given, actual] = await Promise.all([hmac(key, input), hmac(key, expected)]);
  return constantTimeEqual(given, actual);
}

export async function signGateToken(now = Date.now()) {
  warnIfGateClosed();
  if (!sitePasswordConfigured()) return null;
  const raw = await hmacKeyBytes();
  if (!raw) return null;
  const payload: Payload = { v: TOKEN_VERSION, exp: Math.floor(now / 1000) + GATE_MAX_AGE_SECONDS };
  const body = bytesToBase64Url(encoder().encode(JSON.stringify(payload)));
  const signature = await hmac(await importHmac(raw), body);
  return `${body}.${bytesToBase64Url(signature)}`;
}

export async function verifyGateToken(token: string | undefined | null, now = Date.now()) {
  warnIfGateClosed();
  if (!sitePasswordConfigured() || !token) return false;
  const raw = await hmacKeyBytes();
  if (!raw) return false;
  const dot = token.indexOf(".");
  if (dot <= 0 || dot !== token.lastIndexOf(".")) return false;
  const body = token.slice(0, dot);
  const signature = base64UrlToBytes(token.slice(dot + 1));
  if (!signature) return false;
  const expected = await hmac(await importHmac(raw), body);
  if (!constantTimeEqual(expected, signature)) return false;
  const payloadBytes = base64UrlToBytes(body);
  if (!payloadBytes) return false;
  try {
    const payload = JSON.parse(new TextDecoder().decode(payloadBytes)) as Payload;
    if (payload.v !== TOKEN_VERSION || typeof payload.exp !== "number") return false;
    return payload.exp * 1000 > now;
  } catch {
    return false;
  }
}
