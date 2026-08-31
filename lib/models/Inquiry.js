import mongoose from "mongoose";

const InquirySchema = new mongoose.Schema(
  {
    parentName: { type: String, required: true },
    phone: { type: String, default: "" },
    email: { type: String, default: "" },
    childClass: { type: String, default: "" },
    type: {
      type: String,
      enum: ["inquiry", "recommendation"],
      default: "inquiry",
    },
    message: { type: String, required: true },
    status: { type: String, enum: ["new", "read"], default: "new" },
  },
  { timestamps: true }
);

export default mongoose.models.Inquiry ||
  mongoose.model("Inquiry", InquirySchema);
