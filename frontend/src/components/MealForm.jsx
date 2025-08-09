import React, { useState } from "react";

export default function MealForm({ onSubmit }) {
  const [dish, setDish] = useState("");
  const [servings, setServings] = useState(1);

  return (
    <div className="glass p-6 rounded-xl shadow max-w-2xl w-full">
      <h3 className="text-lg font-semibold">Calorie Lookup</h3>
      <div className="mt-4 flex gap-3">
        <input
          className="flex-1 p-3 rounded border"
          placeholder="e.g., chicken biryani"
          value={dish}
          onChange={(e) => setDish(e.target.value)}
        />
        <input
          type="number"
          className="w-28 p-3 rounded border"
          min="1"
          value={servings}
          onChange={(e) => setServings(Number(e.target.value))}
        />
        <button
          className="px-4 py-2 rounded bg-primary-500 text-white"
          onClick={() => onSubmit({ dish_name: dish, servings })}
        >
          Get
        </button>
      </div>
      <p className="mt-3 text-sm text-slate-500">Use plain dish name. We apply fuzzy matching under the hood.</p>
    </div>
  );
}