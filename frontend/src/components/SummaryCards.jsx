export default function SummaryCards({ budget = 0, total = 0, categoryTotals = {} }) {
  const remaining = budget - total;
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="p-4 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 hover:shadow-md transition">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm text-gray-500">Budget</h3>
            <p className="text-2xl font-semibold text-gray-900 dark:text-white">${budget.toFixed(2)}</p>
          </div>
          <div className="w-12 h-12 rounded-lg bg-indigo-50 dark:bg-indigo-900 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2-1.343-2-3-2z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14v7" />
            </svg>
          </div>
        </div>
      </div>

      <div className="p-4 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 hover:shadow-md transition">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm text-gray-500">Total Spent</h3>
            <p className="text-2xl font-semibold text-red-600">${total.toFixed(2)}</p>
          </div>
          <div className="w-12 h-12 rounded-lg bg-red-50 dark:bg-red-900 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3" />
            </svg>
          </div>
        </div>
      </div>

      <div className="p-4 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 hover:shadow-md transition">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm text-gray-500">Remaining</h3>
            <p className={`text-2xl font-semibold ${remaining < 0 ? "text-red-600" : "text-green-600"}`}>
              ${remaining.toFixed(2)}
            </p>
          </div>
          <div className={`w-12 h-12 rounded-lg ${remaining < 0 ? "bg-red-50 dark:bg-red-900" : "bg-green-50 dark:bg-green-900"} flex items-center justify-center`}>
            <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 ${remaining < 0 ? "text-red-600" : "text-green-600"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3" />
            </svg>
          </div>
        </div>
      </div>

      <div className="md:col-span-3 p-4 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
        <h3 className="text-sm text-gray-500 mb-3">Category Totals</h3>
        <div className="flex flex-wrap gap-3">
          {Object.entries(categoryTotals).map(([cat, val]) => (
            <div key={cat} className="flex items-center gap-3 bg-gray-50 dark:bg-gray-900 px-3 py-2 rounded-lg">
              <div className="w-3 h-3 rounded-full bg-indigo-500" />
              <div className="text-sm text-gray-700 dark:text-gray-200">{cat}</div>
              <div className="text-sm font-medium text-gray-900 dark:text-white">${val.toFixed(2)}</div>
            </div>
          ))}
          {Object.keys(categoryTotals).length === 0 && (
            <div className="text-sm text-gray-500">No expenses yet — add your first expense to see category totals.</div>
          )}
        </div>
      </div>
    </div>
  );
}

