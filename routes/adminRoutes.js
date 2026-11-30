import { Router } from "express";
import User from "../models/User.js";
import Item from "../models/Item.js";
import Claim from "../models/Claim.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";
const router = Router();
router.use(protect, adminOnly);
router.get("/stats", async (req, res, next) => {
  try {
    const [users, items, lost, found, claims, pendingClaims] = await Promise.all([
      User.countDocuments(), Item.countDocuments(), Item.countDocuments({ type: "lost" }),
      Item.countDocuments({ type: "found" }), Claim.countDocuments(), Claim.countDocuments({ status: "pending" })
    ]);
    res.json({ users, items, lost, found, claims, pendingClaims });
  } catch (e) { next(e); }
});
router.get("/items", async (req, res, next) => {
  try { res.json({ items: await Item.find().populate("owner", "name email").sort({ createdAt: -1 }) }); }
  catch (e) { next(e); }
});
router.get("/claims", async (req, res, next) => {
  try { res.json({ claims: await Claim.find().populate("item").populate("claimant", "name email").sort({ createdAt: -1 }) }); }
  catch (e) { next(e); }
});
router.patch("/users/:id/role", async (req, res, next) => {
  try {
    if (!["user", "admin"].includes(req.body.role)) return res.status(400).json({ message: "Role must be user or admin" });
    const user = await User.findByIdAndUpdate(req.params.id, { role: req.body.role }, { new: true }).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({ message: "Role updated", user });
  } catch (e) { next(e); }
});
export default router;
