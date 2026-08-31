import mongoose from "mongoose";

const SiteContentSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true }, // e.g. 'home', 'about', 'academics', 'admissions', 'student-life', 'parents-corner', 'contact'
    en: { type: mongoose.Schema.Types.Mixed, default: {} },
    fr: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  { timestamps: true }
);

export default mongoose.models.SiteContent ||
  mongoose.model("SiteContent", SiteContentSchema);
