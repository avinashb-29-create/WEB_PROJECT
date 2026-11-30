import { Router } from "express";
import multer from "multer";
import path from "path";
import { body, validationResult } from "express-validator";
import Item from "../models/Item.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";
const router = Router();
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, `${Date.now()}-${Math.round(Math.random()*1e9)}${path.extname(file.originalname).toLowerCase()}`)
});
const upload = multer({ storage, limits: { fileSize: 3 * 1024 * 1024 }, fileFilter: (req, file, cb) => {
  if (/^image\/(jpeg|png|webp|gif)$/.test(file.mimetype)) cb(null, true);
  else cb(new Error("Only JPEG, PNG, WEBP or GIF images are allowed"));
}});
router.get("/", async (req, res, next) => {
  try {
    const { q, category, location, type, sort = "newest", status = "open" } = req.query;
    const filter = {};
    if (status !== "all") filter.status = status;
    if (category) filter.category = category;
    if (location) filter.location = { $regex: location, $options: "i" };
    if (type) filter.type = type;
    if (q) filter.$or = ["title", "description", "location"].map(k => ({ [k]: { $regex: q, $options: "i" } }));
    const order = sort === "oldest" ? 1 : -1;
    const items = await Item.find(filter).populate("owner", "name").sort({ itemDate: order, createdAt: -1 }).limit(100);
    res.json({ count: items.length, items });
  } catch (e) { next(e); }
});
router.get("/mine", protect, async (req, res, next) => {
  try { res.json({ items: await Item.find({ owner: req.user._id }).sort({ createdAt: -1 }) }); }
  catch (e) { next(e); }
});
router.get("/:id", async (req, res, next) => {
  try {
    const item = await Item.findById(req.params.id).populate("owner", "name");
    if (!item) return res.status(404).json({ message: "Item not found" });
    res.json({ item });
  } catch (e) { next(e); }
});
router.post("/", protect, upload.single("image"), [
  body("title").trim().notEmpty(), body("category").notEmpty(),
  body("description").trim().notEmpty(), body("location").trim().notEmpty(),
  body("itemDate").isISO8601(), body("type").isIn(["lost", "found"])
], async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ message: "Invalid item details", errors: errors.array() });
    const item = await Item.create({ ...req.body, owner: req.user._id, imageUrl: req.file ? `/uploads/${req.file.filename}` : "" });
    res.status(201).json({ message: "Item reported successfully", item });
  } catch (e) { next(e); }
});
router.put("/:id", protect, async (req, res, next) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Item not found" });
    if (String(item.owner) !== String(req.user._id) && req.user.role !== "admin") return res.status(403).json({ message: "You cannot edit this listing" });
    const allowed = ["title", "category", "description", "location", "itemDate", "type", "status"];
    allowed.forEach(k => { if (req.body[k] !== undefined) item[k] = req.body[k]; });
    await item.save();
    res.json({ message: "Item updated", item });
  } catch (e) { next(e); }
});
router.delete("/:id", protect, async (req, res, next) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Item not found" });
    if (String(item.owner) !== String(req.user._id) && req.user.role !== "admin") return res.status(403).json({ message: "You cannot delete this listing" });
    await item.deleteOne();
    res.json({ message: "Item deleted" });
  } catch (e) { next(e); }
});
router.patch("/:id/status", protect, async (req, res, next) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Item not found" });
    if (String(item.owner) !== String(req.user._id) && req.user.role !== "admin") return res.status(403).json({ message: "Not allowed" });
    if (!["open", "claimed", "returned", "closed"].includes(req.body.status)) return res.status(400).json({ message: "Invalid status" });
    item.status = req.body.status; await item.save();
    res.json({ message: "Status updated", item });
  } catch (e) { next(e); }
});
export default router;
