"use client";

import { useEffect, useState } from "react";

export default function InquiriesInbox() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  function load() {
    fetch("/api/inquiries")
      .then((r) => r.json())
      .then((data) => {
        setItems(data);
        setLoading(false);
      });
  }

  useEffect(load, []);

  async function markRead(id) {
    await fetch(`/api/inquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: "read" }),
    });
    load();
  }

  async function remove(id) {
    await fetch(`/api/inquiries/${id}`, { method: "DELETE" });
    load();
  }

  if (loading) return <p className="text-sm text-navy/60">Loading...</p>;

  return (
    <div className="bg-white border border-navy/10 rounded-xl p-5 mt-6">
      <h2 className="font-display font-semibold text-navy mb-4">
        Parent messages ({items.filter((i) => i.status === "new").length} new)
      </h2>
      {items.length === 0 && <p className="text-sm text-navy/50">No messages yet.</p>}
      <ul className="divide-y divide-navy/10">
        {items.map((it) => (
          <li key={it._id} className="py-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="font-medium text-navy text-sm">
                  {it.parentName}{" "}
                  <span className="text-xs uppercase text-gold font-semibold ml-1">
                    {it.type}
                  </span>
                  {it.status === "new" && (
                    <span className="text-xs bg-leaf/20 text-leaf-dark font-semibold px-2 py-0.5 rounded-full ml-2">
                      New
                    </span>
                  )}
                </div>
                <div className="text-xs text-navy/50 mt-0.5">
                  {[it.phone, it.email, it.childClass].filter(Boolean).join(" · ")}
                </div>
                <p className="text-sm text-navy/80 mt-1.5">{it.message}</p>
              </div>
              <div className="flex flex-col gap-1 items-end shrink-0">
                {it.status === "new" && (
                  <button
                    onClick={() => markRead(it._id)}
                    className="text-xs font-semibold text-forest"
                  >
                    Mark read
                  </button>
                )}
                <button
                  onClick={() => remove(it._id)}
                  className="text-xs font-semibold text-red-600"
                >
                  Delete
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
