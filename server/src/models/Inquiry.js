import mongoose from "mongoose";

const inquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    business: { type: String, default: "", trim: true },
    phone: { type: String, required: true, trim: true },
    product: { type: String, required: true, trim: true },
    monthlyVolume: { type: String, default: "50-200 keys" },
    message: { type: String, default: "", trim: true }
  },
  { timestamps: true }
);

export const Inquiry = mongoose.model("Inquiry", inquirySchema);
