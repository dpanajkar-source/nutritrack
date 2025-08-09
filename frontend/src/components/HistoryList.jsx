import React from "react";

export default function HistoryList({ items = [] }) {
  if (!items.length) return <p className="text-sm text-slate-500 mt-4">No history yet.</p>;
  return (
    <div className="mt-6">
      <h4 className="text-sm font-semibold mb-2">History</h4>
      <ul className="space-y-2">
        {items.map((h, i) => (
          <li key={i} className="p-3 rounded bg-white/60 flex justify-between">
            <div>
              <div className="font-medium">{h.matched || h.dish}</div>
              <div className="text-xs text-slate-600">{h.servings} serv · {h.calories} kcal</div>
            </div>
            <div className="text-xs text-slate-500">{/* date placeholder */}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}