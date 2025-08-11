export interface CalorieResult {
  matched_dish: string;
  calories_per_serving: number;
  total_calories: number;
  protein_per_serving?: number | null;
  carbs_per_serving?: number | null;
  fat_per_serving?: number | null;
  source: string;
}