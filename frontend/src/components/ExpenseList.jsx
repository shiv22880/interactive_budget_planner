export default function ExpenseList({ expenses = [], onDelete }) {
  return (
    <div className="p-4 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
      <div className="flex justify-between items-center mb-3">
        <h2 className="text-lg font-semibold">Expenses</h2>
        <span className="text-sm text-gray-500">{expenses.length} items</span>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm divide-y divide-gray-100 dark:divide-gray-700">
          <thead>
            <tr className="text-left text-gray-500">
              <th className="py-3 px-2">Title</th>
              <th className="py-3 px-2">Amount</th>
              <th className="py-3 px-2">Category</th>
              <th className="py-3 px-2">Date</th>
              <th className="py-3 px-2"></th>
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-transparent">
            {expenses.map((e, idx) => (
              <tr key={e._id} className={`hover:bg-gray-50 dark:hover:bg-gray-900 transition ${idx % 2 === 0 ? "bg-white dark:bg-gray-800" : "bg-gray-50 dark:bg-gray-900"}`}>
                <td className="py-3 px-2">{e.title}</td>
                <td className="py-3 px-2 font-medium text-gray-900 dark:text-white">${e.amount.toFixed(2)}</td>
                <td className="py-3 px-2 text-sm text-gray-600 dark:text-gray-300">{e.category}</td>
                <td className="py-3 px-2 text-sm text-gray-600 dark:text-gray-300">{new Date(e.date).toLocaleDateString()}</td>
                <td className="py-3 px-2 text-right">
                  <button
                    onClick={() => onDelete?.(e._id)}
                    className="inline-flex items-center gap-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900 px-2 py-1 rounded transition"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    <span className="sr-only">Delete</span>
                  </button>
                </td>
              </tr>
            ))}
            {expenses.length === 0 && (
              <tr>
                <td colSpan={5} className="py-6 text-center text-gray-500">No expenses yet — add one to get started.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

