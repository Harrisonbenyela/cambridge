import mongoose from "mongoose";

const GalleryItemSchema = new mongoose.Schema(
  {
    type: { type: String, enum: ["image", "video"], required: true },
    url: { type: String, required: true },
    thumbnailUrl: { type: String, default: "" },
    category: {
      type: String,
      enum: ["campus", "classroom", "events", "sports", "staff", "other"],
      default: "campus",
    },
    caption_en: { type: String, default: "" },
    caption_fr: { type: String, default: "" },
    showOnHomeSlideshow: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.models.GalleryItem ||
  mongoose.model("GalleryItem", GalleryItemSchema);
