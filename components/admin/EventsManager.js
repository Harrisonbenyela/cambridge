"use client";

import { useEffect, useState } from "react";

const EMPTY = {
  title_en: "",
  title_fr: "",
  description_en: "",
  description_fr: "",
  date: "",
  pinned: false,
};

export default function EventsManager({ category, title, showPinned = false }) {
  const [events, setEvents] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  function load() {
    fetch(`/api/events?category=${category}`)
      .then((r) => r.json())
      .then((data) => {
        setEvents(data);
        setLoading(false);
      });
  }

  useEffect(load, [category]);

  async function handleAdd(e) {
    e.preventDefault();
    if (!form.title_en || !form.date) return;
    setSaving(true);
    await fetch("/api/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, category }),
    });
    setForm(EMPTY);
    setSaving(false);
    load();
  }

  async function handleDelete(id) {
    await fetch(`/api/events/${id}`, { method: "DELETE" });
    load();
  }

  return (
    <div className="bg-white border border-navy/10 rounded-xl p-5 mt-6">
      <h2 className="font-display font-semibold text-navy mb-4">{title}</h2>

      {loading ? (
        <p className="text-sm text-navy/60">Loading...</p>
      ) : (
        <ul className="divide-y divide-navy/10 mb-5">
          {events.length === 0 && (
            <li className="text-sm text-navy/50 py-2">No dates added yet.</li>
          )}
          {events.map((ev) => (
            <li key={ev._id} className="flex items-center justify-between py-2 text-sm gap-3">
              <div>
                <div className="text-navy font-medium">
                  {ev.title_en} {ev.pinned && <span className="text-gold text-xs ml-1">(pinned)</span>}
                </div>
                <div className="text-navy/50">
                  {new Date(ev.date).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </div>
              </div>
              <button
                onClick={() => handleDelete(ev._id)}
                className="text-red-600 text-xs font-semibold shrink-0"
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}

      <form onSubmit={handleAdd} className="grid sm:grid-cols-2 gap-3 border-t border-navy/10 pt-4">
        <input
          placeholder="Title (English)"
          value={form.title_en}
          onChange={(e) => setForm({ ...form, title_en: e.target.value })}
          className="border border-navy/20 rounded-lg px-3 py-2 text-sm"
        />
        <input
          placeholder="Titre (Français)"
          value={form.title_fr}
          onChange={(e) => setForm({ ...form, title_fr: e.target.value })}
          className="border border-navy/20 rounded-lg px-3 py-2 text-sm"
        />
        <input
          type="date"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
          className="border border-navy/20 rounded-lg px-3 py-2 text-sm"
        />
        {showPinned && (
          <label className="flex items-center gap-2 text-sm text-navy/70">
            <input
              type="checkbox"
              checked={form.pinned}
              onChange={(e) => setForm({ ...form, pinned: e.target.checked })}
            />
            Pin as important
          </label>
        )}
        <button
          type="submit"
          disabled={saving}
          className="sm:col-span-2 bg-forest hover:bg-forest-light text-cream font-semibold px-4 py-2 rounded-lg text-sm transition-colors disabled:opacity-60"
        >
          {saving ? "Adding..." : "+ Add date"}
        </button>
      </form>
    </div>
  );
}
