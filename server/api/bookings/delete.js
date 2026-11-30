import { validToken } from "../../staff-auth.js";
import { db } from "hatchable";

export const access = "public";
export const methods = ["POST"];


export default async function (req, res) {
  if (!validToken(req)) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  const { id } = req.body || {};
  if (!id) {
    return res.status(400).json({ error: "id required" });
  }
  await db.query(`DELETE FROM bookings WHERE id = $1`, [id]);
  res.json({ success: true });
}