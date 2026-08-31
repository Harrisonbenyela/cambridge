"use client";

import { useEffect, useState } from "react";
import ListEditor from "./ListEditor";
import RepeaterEditor from "./RepeaterEditor";

function LangColumn({ langLabel, data, setData, schema }) {
  function setField(name, value) {
    setData({ ...data, [name]: value });
  }

  return (
    <div className="bg-white border border-navy/10 rounded-xl p-5">
      <h3 className="font-display font-semibold text-navy mb-4">{langLabel}</h3>
      {schema.map((f) => {
        if (f.type === "text") {
          return (
            <div key={f.name} className="mb-4">
              <label className="text-sm font-medium text-navy/80 block mb-1">{f.label}</label>
              <input
                value={data[f.name] || ""}
                onChange={(e) => setField(f.name, e.target.value)}
                className="w-full border border-navy/20 rounded-lg px-3 py-2 text-sm"
              />
            </div>
          );
        }
        if (f.type === "textarea") {
          return (
            <div key={f.name} className="mb-4">
              <label className="text-sm font-medium text-navy/80 block mb-1">{f.label}</label>
              <textarea
                value={data[f.name] || ""}
                onChange={(e) => setField(f.name, e.target.value)}
                rows={f.rows || 4}
                className="w-full border border-navy/20 rounded-lg px-3 py-2 text-sm"
              />
            </div>
          );
        }
        if (f.type === "list") {
          return (
            <ListEditor
              key={f.name}
              label={f.label}
              items={data[f.name] || []}
              onChange={(v) => setField(f.name, v)}
            />
          );
        }
        if (f.type === "repeater") {
          return (
            <RepeaterEditor
              key={f.name}
              label={f.label}
              items={data[f.name] || []}
              fields={f.fields}
              emptyItem={f.emptyItem}
              onChange={(v) => setField(f.name, v)}
            />
          );
        }
        return null;
      })}
    </div>
  );
}

export default function BilingualPageEditor({ contentKey, title, schema }) {
  const [en, setEn] = useState({});
  const [fr, setFr] = useState({});
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    fetch(`/api/content/${contentKey}`)
      .then((r) => r.json())
      .then((doc) => {
        setEn(doc.en || {});
        setFr(doc.fr || {});
        setLoading(false);
      });
  }, [contentKey]);

  async function handleSave() {
    setStatus("saving");
    try {
      const res = await fetch(`/api/content/${contentKey}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ en, fr }),
      });
      if (!res.ok) throw new Error();
      setStatus("saved");
      setTimeout(() => setStatus("idle"), 2000);
    } catch {
      setStatus("error");
    }
  }

  if (loading) return <p className="text-sm text-navy/60">Loading...</p>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-2xl font-semibold text-navy">{title}</h1>
        <button
          onClick={handleSave}
          disabled={status === "saving"}
          className="bg-leaf hover:bg-leaf-dark text-navy font-semibold px-5 py-2 rounded-full text-sm transition-colors disabled:opacity-60"
        >
          {status === "saving" ? "Saving..." : "Save changes"}
        </button>
      </div>
      {status === "saved" && (
        <p className="text-sm text-forest font-medium mb-4">Saved.</p>
      )}
      {status === "error" && (
        <p className="text-sm text-red-600 font-medium mb-4">Could not save. Try again.</p>
      )}
      <div className="grid lg:grid-cols-2 gap-6">
        <LangColumn langLabel="English" data={en} setData={setEn} schema={schema} />
        <LangColumn langLabel="Français" data={fr} setData={setFr} schema={schema} />
      </div>
    </div>
  );
}
