import mongoose from "mongoose";
const itemSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 100 },
  category: { type: String, required: true, enum: ["Electronics", "Books", "Accessories", "ID Cards", "Clothing", "Bags", "Other"] },
  description: { type: String, required: true, maxlength: 1000 },
  location: { type: String, required: true, trim: true },
  itemDate: { type: Date, required: true },
  type: { type: String, enum: ["lost", "found"], required: true },
  status: { type: String, enum: ["open", "claimed", "returned", "closed"], default: "open" },
  imageUrl: { type: String, default: "" },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
}, { timestamps: true });
itemSchema.index({ title: "text", description: "text", location: "text" });
export default mongoose.model("Item", itemSchema);
