"use client";

export default function ListEditor({ label, items = [], onChange }) {
  function updateItem(i, value) {
    const next = [...items];
    next[i] = value;
    onChange(next);
  }
  function removeItem(i) {
    onChange(items.filter((_, idx) => idx !== i));
  }
  function addItem() {
    onChange([...items, ""]);
  }

  return (
    <div className="mb-4">
      {label && <label className="text-sm font-medium text-navy/80 block mb-1">{label}</label>}
      <div className="space-y-2">
        {items.map((item, i) => (
          <div key={i} className="flex gap-2">
            <input
              value={item}
              onChange={(e) => updateItem(i, e.target.value)}
              className="flex-1 border border-navy/20 rounded-lg px-3 py-1.5 text-sm"
            />
            <button
              type="button"
              onClick={() => removeItem(i)}
              className="text-red-600 text-xs font-semibold px-2"
            >
              Remove
            </button>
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
