import { login } from "../../staff-auth.js";
export const access = "public";
export const methods = ["POST"];

export default async function (req, res) {
  const body = req.body || {};
  const user = String(body.username || "").trim();
  const pass = String(body.password || "");

  const token = login(user, pass);
  if (token) {
    return res.json({
      success: true,
      token,
      message: "Logged in"
    });
  }

  res.status(401).json({ success: false, error: "Invalid ID or password" });
}