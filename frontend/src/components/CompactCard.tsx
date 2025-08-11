import React from 'react'
import type { CalorieResult } from '../types'
export const CompactCard: React.FC<{ data: CalorieResult }> = ({ data }) => {
  return (
    <div className="p-4 bg-white/80 rounded-lg shadow-sm">
      <table className="w-full text-sm">
        <tbody>
          <tr className="border-b"><td className="p-2 font-semibold">Calories / Serving</td><td className="p-2 font-bold">{data.calories_per_serving} kcal</td></tr>
          <tr className="border-b"><td className="p-2 font-semibold">Total Calories</td><td className="p-2 font-bold">{data.total_calories} kcal</td></tr>
          <tr className="border-b"><td className="p-2 font-semibold">Macros (P / C / F)</td><td className="p-2">{data.protein_per_serving ?? '-'} g / {data.carbs_per_serving ?? '-'} g / {data.fat_per_serving ?? '-'} g</td></tr>
          <tr className="border-b"><td className="p-2 font-semibold">Matched Dish</td><td className="p-2">{data.matched_dish}</td></tr>
          <tr><td className="p-2 font-semibold">Source</td><td className="p-2 text-xs text-gray-600">{data.source}</td></tr>
        </tbody>
      </table>
    </div>
  )
}