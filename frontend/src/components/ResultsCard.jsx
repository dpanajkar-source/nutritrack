import React from "react";

export default function ResultsCard({ data }) {
  if (!data) return null;
  const cached = (data.source || "").toLowerCase().includes("cached");
  return (
    <div className="glass p-6 rounded-xl shadow max-w-2xl w-full mt-6">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl font-bold">{data.matched_dish || data.dish_name}</h2>
          <p className="text-sm text-slate-600">{data.source}</p>
        </div>
        {cached && <div className="text-xs px-2 py-1 bg-yellow-100 rounded">Cached</div>}
      </div>

      <div className="grid grid-cols-3 gap-4 mt-6">
        <div className="p-4 bg-white/60 rounded-lg text-center">
          <div className="text-lg font-semibold">{data.total_calories}</div>
          <div className="text-xs text-slate-600">Total kcal</div>
        </div>

        <div className="p-4 bg-white/60 rounded-lg text-center">
          <div className="text-lg font-semibold">{data.servings}</div>
          <div className="text-xs text-slate-600">Servings</div>
        </div>

        <div className="p-4 bg-white/60 rounded-lg text-center">
          <div className="text-lg font-semibold">{data.calories_per_serving}</div>
          <div className="text-xs text-slate-600">Per serving</div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-4">
        <div className="text-center">
          <div className="text-sm font-medium">Protein</div>
          <div className="text-lg">{data.protein_per_serving ?? "-" } g</div>
        </div>
        <div className="text-center">
          <div className="text-sm font-medium">Carbs</div>
          <div className="text-lg">{data.carbs_per_serving ?? "-" } g</div>
        </div>
        <div className="text-center">
          <div className="text-sm font-medium">Fat</div>
          <div className="text-lg">{data.fat_per_serving ?? "-" } g</div>
        </div>
      </div>
    </div>
  );
}