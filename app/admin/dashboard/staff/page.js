"use client";

import { useEffect, useState } from "react";
import MediaUploader from "@/components/admin/MediaUploader";

const EMPTY = {
  name: "",
  category: "teacher",
  role_en: "",
  role_fr: "",
  bio_en: "",
  bio_fr: "",
  photoUrl: "",
  order: 0,
};

const CATEGORIES = [
  { value: "founder", label: "Founder" },
  { value: "department_head", label: "Department Head" },
  { value: "teacher", label: "Teacher" },
  { value: "admin", label: "Administrative Staff" },
];

export default function StaffDashboardPage() {
  const [staff, setStaff] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(EMPTY);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);

  function load() {
    fetch("/api/staff")
      .then((r) => r.json())
      .then((data) => {
        setStaff(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }

  useEffect(load, []);

  function startEdit(member) {
    setEditingId(member.id ?? member._id);
    setForm({ ...EMPTY, ...member });
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(EMPTY);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.name) return;
    setSaving(true);
    if (editingId) {
      await fetch(`/api/staff/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    } else {
      await fetch("/api/staff", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    }
    setSaving(false);
    cancelEdit();
    load();
  }

  async function handleDelete(id) {
    await fetch(`/api/staff/${id}`, { method: "DELETE" });
    load();
  }

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-navy mb-6">Staff directory</h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white border border-navy/10 rounded-xl p-5 mb-8 grid sm:grid-cols-2 gap-4"
      >
        <div className="sm:col-span-2 flex items-center gap-4">
          {form.photoUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={form.photoUrl} alt="" className="w-16 h-16 rounded-full object-cover" />
          )}
          <MediaUploader
            label={form.photoUrl ? "Change photo" : "Upload photo"}
            accept="image/*"
            onUploaded={({ url }) => setForm({ ...form, photoUrl: url })}
          />
        </div>

        <input
          placeholder="Full name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="border border-navy/20 rounded-lg px-3 py-2 text-sm"
        />
        <select
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
          className="border border-navy/20 rounded-lg px-3 py-2 text-sm"
        >
          {CATEGORIES.map((c) => (
            <option key={c.value} value={c.value}>{c.label}</option>
          ))}
        </select>
        <input
          placeholder="Role/title (English) e.g. 'Class 3 Teacher'"
          value={form.role_en}
          onChange={(e) => setForm({ ...form, role_en: e.target.value })}
          className="border border-navy/20 rounded-lg px-3 py-2 text-sm"
        />
        <input
          placeholder="Rôle/titre (Français)"
          value={form.role_fr}
          onChange={(e) => setForm({ ...form, role_fr: e.target.value })}
          className="border border-navy/20 rounded-lg px-3 py-2 text-sm"
        />
        <textarea
          placeholder="Short bio (English)"
          value={form.bio_en}
          onChange={(e) => setForm({ ...form, bio_en: e.target.value })}
          rows={3}
          className="border border-navy/20 rounded-lg px-3 py-2 text-sm"
        />
        <textarea
          placeholder="Courte biographie (Français)"
          value={form.bio_fr}
          onChange={(e) => setForm({ ...form, bio_fr: e.target.value })}
          rows={3}
          className="border border-navy/20 rounded-lg px-3 py-2 text-sm"
        />

        <div className="sm:col-span-2 flex gap-3">
          <button
            type="submit"
            disabled={saving}
            className="bg-leaf hover:bg-leaf-dark text-navy font-semibold px-5 py-2 rounded-full text-sm transition-colors disabled:opacity-60"
          >
            {saving ? "Saving..." : editingId ? "Update staff member" : "+ Add staff member"}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={cancelEdit}
              className="text-sm font-semibold text-navy/60"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {loading ? (
        <p className="text-sm text-navy/60">Loading...</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {staff.map((m) => {
            const id = m.id ?? m._id;
            return (
              <div key={id} className="bg-white border border-navy/10 rounded-xl p-4">
                <div className="flex items-center gap-3">
                  {m.photoUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={m.photoUrl} alt={m.name} loading="lazy" className="w-12 h-12 rounded-full object-cover" />
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-navy/10" />
                  )}
                  <div>
                    <div className="font-medium text-navy text-sm">{m.name}</div>
                    <div className="text-xs text-navy/50">{m.role_en}</div>
                  </div>
                </div>
                <div className="flex gap-3 mt-3">
                  <button
                    onClick={() => startEdit(m)}
                    className="text-xs font-semibold text-forest"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(id)}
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