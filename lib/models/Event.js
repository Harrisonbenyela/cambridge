import mongoose from "mongoose";

const EventSchema = new mongoose.Schema(
  {
    title_en: { type: String, required: true },
    title_fr: { type: String, default: "" },
    description_en: { type: String, default: "" },
    description_fr: { type: String, default: "" },
    date: { type: Date, required: true },
    endDate: { type: Date },
    category: {
      type: String,
      enum: ["academic_calendar", "admissions", "notification", "student_life"],
      default: "academic_calendar",
    },
    pinned: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.models.Event || mongoose.model("Event", EventSchema);
