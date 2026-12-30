import mongoose from "mongoose";

const planSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    platform: { type: String, required: true },
    badge: { type: String, default: "" },
    priceLabel: { type: String, required: true },
    unitLabel: { type: String, required: true },
    highlights: [{ type: String }],
    order: { type: Number, default: 0 }
  },
  { timestamps: true }
);

export const Plan = mongoose.model("Plan", planSchema);
