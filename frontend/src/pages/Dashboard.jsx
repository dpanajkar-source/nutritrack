import React, { useState, useEffect } from "react";
import { useAuth } from "../store/authStore";
import MealForm from "../components/MealForm";
import ResultsCard from "../components/ResultsCard";
import HistoryList from "../components/HistoryList";
import { post, get } from "../lib/api";

export default function Dashboard() {
  const { email } = useAuth();
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    if (email) fetchHistory();
  }, [email]);

  async function fetchHistory() {
    try {
      const h = await get(`/history/${email}`);
      setHistory(h);
    } catch (e) { /* ignore */ }
  }

  async function onSubmit({ dish_name, servings }) {
    try {
      const r = await post("/get-calories", { user_email: email, dish_name, servings });
      setResult(r);
      fetchHistory();
    } catch (err) {
      alert(err.detail || "Lookup failed");
    }
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <MealForm onSubmit={onSubmit} />
      <ResultsCard data={result} />
      <HistoryList items={history} />
    </div>
  );
}