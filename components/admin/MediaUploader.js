"use client";

import { useRef, useState } from "react";

export default function MediaUploader({ onUploaded, label = "Upload photo or video", accept = "image/*,video/*" }) {
  const inputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  async function handleFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError("");

    try {
      const sigRes = await fetch("/api/upload-signature", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ folder: "cambridge-school" }),
      });
      if (!sigRes.ok) throw new Error("Could not get upload signature");
      const { signature, timestamp, cloudName, apiKey, folder } = await sigRes.json();

      const isVideo = file.type.startsWith("video/");
      const formData = new FormData();
      formData.append("file", file);
      formData.append("api_key", apiKey);
      formData.append("timestamp", timestamp);
      formData.append("signature", signature);
      formData.append("folder", folder);

      const uploadRes = await fetch(
        `https://api.cloudinary.com/v1_1/${cloudName}/${isVideo ? "video" : "image"}/upload`,
        { method: "POST", body: formData }
      );
      const data = await uploadRes.json();
      if (!uploadRes.ok) throw new Error(data.error?.message || "Upload failed");

      onUploaded({
        url: data.secure_url,
        type: isVideo ? "video" : "image",
      });
    } catch (err) {
      console.error(err);
      setError(err.message || "Upload failed. Check your Cloudinary settings.");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        onChange={handleFile}
        className="hidden"
        id="media-upload-input"
      />
      <label
        htmlFor="media-upload-input"
        className="inline-block cursor-pointer bg-forest hover:bg-forest-light text-cream text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
      >
        {uploading ? "Uploading..." : label}
      </label>
      {error && <p className="text-xs text-red-600 mt-2">{error}</p>}
    </div>
  );
}
