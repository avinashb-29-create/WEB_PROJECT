import { Router } from "express";
import Claim from "../models/Claim.js";
import Item from "../models/Item.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";
const router = Router();
router.post("/", protect, async (req, res, next) => {
  try {
    const { itemId, message } = req.body;
    if (!itemId || !message?.trim()) return res.status(400).json({ message: "Item and claim message are required" });
    const item = await Item.findById(itemId);
    if (!item) return res.status(404).json({ message: "Item not found" });
    if (String(item.owner) === String(req.user._id)) return res.status(400).json({ message: "You cannot claim your own listing" });
    if (item.status !== "open") return res.status(400).json({ message: "This item is not open for claims" });
    const claim = await Claim.create({ item: itemId, claimant: req.user._id, message: message.trim() });
    res.status(201).json({ message: "Claim submitted", claim });
  } catch (e) {
    if (e.code === 11000) return res.status(409).json({ message: "You have already submitted a claim for this item" });
    next(e);
  }
});
router.get("/mine", protect, async (req, res, next) => {
  try {
    const claims = await Claim.find({ claimant: req.user._id }).populate("item").sort({ createdAt: -1 });
    res.json({ claims });
  } catch (e) { next(e); }
});
router.get("/received", protect, async (req, res, next) => {
  try {
    const owned = await Item.find({ owner: req.user._id }).select("_id");
    const claims = await Claim.find({ item: { $in: owned.map(x => x._id) } }).populate("item").populate("claimant", "name email").sort({ createdAt: -1 });
    res.json({ claims });
  } catch (e) { next(e); }
});
router.patch("/:id/review", protect, async (req, res, next) => {
  try {
    const claim = await Claim.findById(req.params.id).populate("item");
    if (!claim) return res.status(404).json({ message: "Claim not found" });
    const isOwner = String(claim.item.owner) === String(req.user._id);
    if (!isOwner && req.user.role !== "admin") return res.status(403).json({ message: "Only the item owner or admin can review this claim" });
    if (!["approved", "rejected"].includes(req.body.status)) return res.status(400).json({ message: "Status must be approved or rejected" });
    claim.status = req.body.status; claim.reviewedBy = req.user._id; claim.reviewedAt = new Date();
    await claim.save();
    if (req.body.status === "approved") { claim.item.status = "claimed"; await claim.item.save(); }
    res.json({ message: `Claim ${req.body.status}`, claim });
  } catch (e) { next(e); }
});
export default router;
