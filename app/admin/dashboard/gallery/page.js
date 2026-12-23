
 "use client";

import { useEffect, useState } from "react";
import MediaUploader from "@/components/admin/MediaUploader";

const CATEGORIES = [
  { value: "campus", label: "Campus" },
  { value: "classroom", label: "Classroom" },
  { value: "events", label: "Events" },
  { value: "sports", label: "Sports" },
  { value: "staff", label: "Staff" },
  { value: "other", label: "Other" },
];

export default function GalleryDashboardPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pendingCategory, setPendingCategory] = useState("campus");
  const [pendingSlideshow, setPendingSlideshow] = useState(false);

  function load() {
    fetch("/api/gallery")
      .then((r) => r.json())
      .then((data) => {
        setItems(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }

  useEffect(load, []);

  async function handleUploaded({ url, type }) {
    await fetch("/api/gallery", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        url,
        type,
        category: pendingCategory,
        showOnHomeSlideshow: pendingSlideshow,
      }),
    });
    load();
  }

  async function toggleSlideshow(item) {
    const id = item.id ?? item._id;
    await fetch(`/api/gallery/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ showOnHomeSlideshow: !item.showOnHomeSlideshow }),
    });
    load();
  }

  async function updateCategory(item, category) {
    const id = item.id ?? item._id;
    await fetch(`/api/gallery/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ category }),
    });
    load();
  }

  async function updateCaption(item, caption_en) {
    const id = item.id ?? item._id;
    await fetch(`/api/gallery/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ caption_en }),
    });
  }

  async function remove(id) {
    await fetch(`/api/gallery/${id}`, { method: "DELETE" });
    load();
  }

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-navy mb-6">Photos & videos</h1>

      <div className="bg-white border border-navy/10 rounded-xl p-5 mb-8">
        <h2 className="font-semibold text-navy text-sm mb-3">Upload new media</h2>
        <div className="flex flex-wrap gap-3 items-center mb-3">
          <select
            value={pendingCategory}
            onChange={(e) => setPendingCategory(e.target.value)}
            className="border border-navy/20 rounded-lg px-3 py-2 text-sm"
          >
            {CATEGORIES.map((c) => (
              <option key={c.value} value={c.value}>{c.label}</option>
            ))}
          </select>
          <label className="flex items-center gap-2 text-sm text-navy/70">
            <input
              type="checkbox"
              checked={pendingSlideshow}
              onChange={(e) => setPendingSlideshow(e.target.checked)}
            />
            Show on home page slideshow
          </label>
        </div>
        <MediaUploader onUploaded={handleUploaded} />
        <p className="text-xs text-navy/50 mt-2">
          Set the category and slideshow option above, then upload — they apply to the file you pick next.
        </p>
      </div>

      {loading ? (
        <p className="text-sm text-navy/60">Loading...</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((item) => {
            const id = item.id ?? item._id;
            return (
              <div key={id} className="bg-white border border-navy/10 rounded-xl overflow-hidden">
                <div className="aspect-video bg-navy/5">
                  {item.type === "video" ? (
                    <video src={item.url} className="w-full h-full object-cover" muted preload="metadata" />
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={item.url} alt="" loading="lazy" className="w-full h-full object-cover" />
                  )}
                </div>
                <div className="p-3 space-y-2">
                  <select
                    value={item.category}
                    onChange={(e) => updateCategory(item, e.target.value)}
                    className="w-full border border-navy/20 rounded-lg px-2 py-1 text-xs"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c.value} value={c.value}>{c.label}</option>
                    ))}
                  </select>
                  <input
                    defaultValue={item.caption_en}
                    placeholder="Caption (optional)"
                    onBlur={(e) => updateCaption(item, e.target.value)}
                    className="w-full border border-navy/20 rounded-lg px-2 py-1 text-xs"
                  />
                  <label className="flex items-center gap-2 text-xs text-navy/70">
                    <input
                      type="checkbox"
                      checked={!!item.showOnHomeSlideshow}
                      onChange={() => toggleSlideshow(item)}
                    />
                    On home slideshow
                  </label>
                  <button
                    onClick={() => remove(id)}
                    className="text-xs font-semibold text-red-600"
                  >
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}