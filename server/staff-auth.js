import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";

const username = process.env.STAFF_USER || "admin";
const password = process.env.STAFF_PASSWORD;

function signature(payload) {
  return createHmac("sha256", password).update(JSON.stringify([username, payload])).digest("base64url");
}

export function login(user, pass) {
  if (!password || user !== username || pass !== password) return null;
  const expires = Date.now() + 8 * 60 * 60 * 1000;
  const payload = expires + "." + randomBytes(16).toString("hex");
  return payload + "." + signature(payload);
}

export function verify(token) {
  if (!password || typeof token !== "string") return false;
  const parts = /^(\d{13})\.([0-9a-f]{32})\.([A-Za-z0-9_-]{43})$/.exec(token);
  if (!parts || Number(parts[1]) <= Date.now()) return false;
  const expected = signature(parts[1] + "." + parts[2]);
  return timingSafeEqual(Buffer.from(expected), Buffer.from(parts[3]));
}

export function validToken(req) {
  return verify(req.headers["x-staff-token"]);
}
