import { useEffect, useState } from "react";
import { api } from "../api";

export default function BudgetForm({ onSave }) {
  const now = new Date();
  const [month, setMonth] = useState(now.getMonth() + 1);
  const [year, setYear] = useState(now.getFullYear());
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchBudget = async () => {
      const { data } = await api.get("/budget", { params: { month, year } });
      if (data.budget) setAmount(data.budget.amount);
    };
    fetchBudget();
  }, [month, year]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { data } = await api.post("/budget", { month, year, amount: Number(amount) });
    setMessage("Budget saved");
    onSave?.(data.budget);
    setTimeout(() => setMessage(""), 2000);
  };

  return (
    <div className="card">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">Monthly Budget</h2>
        {message && <span className="text-sm text-green-600">{message}</span>}
      </div>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-3">
        <select
          value={month}
          onChange={(e) => setMonth(Number(e.target.value))}
          className="border rounded px-3 py-2 bg-white dark:bg-gray-700"
        >
          {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
        <input
          type="number"
          value={year}
          onChange={(e) => setYear(Number(e.target.value))}
          className="border rounded px-3 py-2 bg-white dark:bg-gray-700"
        />
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Amount"
          className="border rounded px-3 py-2 bg-white dark:bg-gray-700"
        />
        <button className="bg-indigo-600 text-white rounded px-4 py-2 hover:bg-indigo-700">
          Save
        </button>
      </form>
    </div>
  );
}

