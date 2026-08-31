import mongoose from "mongoose";

const StaffMemberSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    category: {
      type: String,
      enum: ["founder", "teacher", "admin", "department_head"],
      default: "teacher",
    },
    role_en: { type: String, default: "" },
    role_fr: { type: String, default: "" },
    bio_en: { type: String, default: "" },
    bio_fr: { type: String, default: "" },
    photoUrl: { type: String, default: "" },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.models.StaffMember ||
  mongoose.model("StaffMember", StaffMemberSchema);
