import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const palette = ["#6366F1", "#22C55E", "#F97316", "#EF4444", "#06B6D4", "#A855F7"];

export default function ChartCard({ categoryTotals = {} }) {
  const labels = Object.keys(categoryTotals);
  const dataValues = Object.values(categoryTotals);

  const data = {
    labels,
    datasets: [
      {
        data: dataValues,
        backgroundColor: palette,
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-3">Spending Breakdown</h3>
      {labels.length ? <Pie data={data} /> : <p className="text-gray-500">No data yet</p>}
    </div>
  );
}

