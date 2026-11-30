import { verify } from "../../staff-auth.js";
export const access = "public";
export const methods = ["POST"];

export default async function (req, res) {
  const token = String((req.body && req.body.token) || req.headers["x-staff-token"] || "");
  if (verify(token)) {
    return res.json({ ok: true });
  }
  res.status(401).json({ ok: false });
}