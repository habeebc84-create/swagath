import { validToken } from "../../staff-auth.js";
import { db } from "hatchable";

export const access = "public";
export const methods = ["GET"];


export default async function (req, res) {
  if (!validToken(req)) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  const { rows } = await db.query(
    `SELECT * FROM catering_inquiries ORDER BY created_at DESC LIMIT 100`
  );
  res.json({ inquiries: rows });
}