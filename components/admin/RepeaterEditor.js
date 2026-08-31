"use client";

export default function RepeaterEditor({ label, items = [], fields, onChange, emptyItem }) {
  function updateField(i, fieldName, value) {
    const next = items.map((it, idx) => (idx === i ? { ...it, [fieldName]: value } : it));
    onChange(next);
  }
  function removeItem(i) {
    onChange(items.filter((_, idx) => idx !== i));
  }
  function addItem() {
    onChange([...items, { ...emptyItem }]);
  }

  return (
    <div className="mb-4">
      {label && <label className="text-sm font-medium text-navy/80 block mb-2">{label}</label>}
      <div className="space-y-3">
        {items.map((item, i) => (
          <div key={i} className="border border-navy/15 rounded-lg p-3 relative">
            <button
              type="button"
              onClick={() => removeItem(i)}
              className="absolute top-2 right-2 text-red-600 text-xs font-semibold"
            >
              Remove
            </button>
            <div className="grid gap-2 pr-16">
              {fields.map((f) => (
                <div key={f.name}>
                  <label className="text-xs text-navy/60">{f.label}</label>
                  {f.type === "textarea" ? (
                    <textarea
                      value={item[f.name] || ""}
                      onChange={(e) => updateField(i, f.name, e.target.value)}
                      rows={2}
                      className="w-full border border-navy/20 rounded-lg px-2 py-1.5 text-sm mt-0.5"
                    />
                  ) : (
                    <input
                      value={item[f.name] || ""}
                      onChange={(e) => updateField(i, f.name, e.target.value)}
                      className="w-full border border-navy/20 rounded-lg px-2 py-1.5 text-sm mt-0.5"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={addItem}
        className="mt-2 text-xs font-semibold text-forest hover:text-leaf-dark"
      >
        + Add item
      </button>
    </div>
  );
}
