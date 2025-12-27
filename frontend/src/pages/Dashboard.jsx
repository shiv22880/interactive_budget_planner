// import { useEffect, useState } from "react";
// import { api } from "../api";
// import SummaryCards from "../components/SummaryCards.jsx";
// import ExpenseForm from "../components/ExpenseForm.jsx";
// import ExpenseList from "../components/ExpenseList.jsx";
// import ChartCard from "../components/ChartCard.jsx";

// export default function Dashboard() {
//   const now = new Date();
//   const [month, setMonth] = useState(now.getMonth() + 1);
//   const [year, setYear] = useState(now.getFullYear());
//   const [expenses, setExpenses] = useState([]);
//   const [budgetAmount, setBudgetAmount] = useState(0);
//   const [total, setTotal] = useState(0);
//   const [categoryTotals, setCategoryTotals] = useState({});
//   const [suggestions, setSuggestions] = useState([]);

//   const loadData = async () => {
//     const { data } = await api.get("/expense", { params: { month, year } });
//     setExpenses(data.expenses);
//     setBudgetAmount(data.budgetAmount || 0);
//     setTotal(data.totalExpenses || 0);
//     setCategoryTotals(data.categoryTotals || {});
//     setSuggestions(data.suggestions || []);
//   };

//   useEffect(() => {
//     loadData();
//   }, [month, year]);

//   const handleAdd = () => loadData();
//   const handleDelete = async (id) => {
//     await api.delete(`/expense/${id}`);
//     loadData();
//   };

//   return (
//     <div className="space-y-4">
//       <div className="flex gap-3 items-center">
//         <select
//           value={month}
//           onChange={(e) => setMonth(Number(e.target.value))}
//           className="border rounded px-3 py-2 bg-white dark:bg-gray-700"
//         >
//           {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
//             <option key={m} value={m}>
//               {m}
//             </option>
//           ))}
//         </select>
//         <input
//           type="number"
//           value={year}
//           onChange={(e) => setYear(Number(e.target.value))}
//           className="border rounded px-3 py-2 bg-white dark:bg-gray-700"
//         />
//       </div>
//       <SummaryCards budget={budgetAmount} total={total} categoryTotals={categoryTotals} />
//       <ExpenseForm onAdd={handleAdd} />
//       <ExpenseList expenses={expenses} onDelete={handleDelete} />
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//         <ChartCard categoryTotals={categoryTotals} />
//         <div className="card">
//           <h3 className="text-lg font-semibold mb-2">AI Suggestions</h3>
//           <ul className="list-disc ml-4 space-y-1 text-sm text-gray-700 dark:text-gray-200">
//             {suggestions.map((s, idx) => (
//               <li key={idx}>{s}</li>
//             ))}
//           </ul>
//         </div>
//       </div>
//     </div>
//   );
// }

import { useEffect, useState } from "react";
import { api } from "../api";
import SummaryCards from "../components/SummaryCards.jsx";
import ExpenseForm from "../components/ExpenseForm.jsx";
import ExpenseList from "../components/ExpenseList.jsx";
import ChartCard from "../components/ChartCard.jsx";

export default function Dashboard() {
  const now = new Date();
  const [month, setMonth] = useState(now.getMonth() + 1);
  const [year, setYear] = useState(now.getFullYear());
  const [expenses, setExpenses] = useState([]);
  const [budgetAmount, setBudgetAmount] = useState(0);
  const [total, setTotal] = useState(0);
  const [categoryTotals, setCategoryTotals] = useState({});
  const [suggestions, setSuggestions] = useState([]);

  const loadData = async () => {
    const { data } = await api.get("/expense", { params: { month, year } });
    setExpenses(data.expenses);
    setBudgetAmount(data.budgetAmount || 0);
    setTotal(data.totalExpenses || 0);
    setCategoryTotals(data.categoryTotals || {});
    setSuggestions(data.suggestions || []);
  };

  useEffect(() => {
    loadData();
  }, [month, year]);

  const handleAdd = () => loadData();
  const handleDelete = async (id) => {
    await api.delete(`/expense/${id}`);
    loadData();
  };

  return (
    <div className="space-y-8">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Dashboard
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Track your spending and financial health
          </p>
        </div>

        {/* FILTERS */}
        <div className="flex items-center gap-3">
          <select
            value={month}
            onChange={(e) => setMonth(Number(e.target.value))}
            className="rounded-lg border px-3 py-2 text-sm bg-white dark:bg-gray-800 dark:border-gray-700"
          >
            {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
              <option key={m} value={m}>
                Month {m}
              </option>
            ))}
          </select>

          <input
            type="number"
            value={year}
            onChange={(e) => setYear(Number(e.target.value))}
            className="w-28 rounded-lg border px-3 py-2 text-sm bg-white dark:bg-gray-800 dark:border-gray-700"
          />
        </div>
      </div>

      {/* SUMMARY */}
      <SummaryCards
        budget={budgetAmount}
        total={total}
        categoryTotals={categoryTotals}
      />

      {/* MAIN CONTENT */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* LEFT */}
        <div className="xl:col-span-2 space-y-6">
          <div className="card">
            <h2 className="text-lg font-semibold mb-3">Add Expense</h2>
            <ExpenseForm onAdd={handleAdd} />
          </div>

          <div className="card">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-semibold">Expenses</h2>
              <span className="text-sm text-gray-500">
                {expenses.length} items
              </span>
            </div>
            <ExpenseList expenses={expenses} onDelete={handleDelete} />
          </div>
        </div>

        {/* RIGHT */}
        <div className="space-y-6">
          <ChartCard categoryTotals={categoryTotals} />

          <div className="card">
            <h3 className="text-lg font-semibold mb-3">
              AI Suggestions
            </h3>

            {suggestions.length === 0 ? (
              <p className="text-sm text-gray-500">
                No suggestions available for this period.
              </p>
            ) : (
              <ul className="space-y-2 text-sm">
                {suggestions.map((s, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-gray-700 dark:text-gray-200"
                  >
                    <span className="mt-1 h-2 w-2 rounded-full bg-indigo-500" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}