import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

function Chart({ transactions }) {
  const filtered = transactions.filter(t => t.amount < 0);

  const data = {
    labels: filtered.map(t => t.category || t.name),
    datasets: [
      {
        data: filtered.map(t => Math.abs(t.amount)),
        backgroundColor: [
          "#ff4d4d",
          "#ff944d",
          "#ffd24d",
          "#4d79ff",
          "#b84dff"
        ]
      }
    ]
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <h3 style={{ textAlign: "center" }}>📊 Gastos</h3>
      <Pie data={data} />
    </div>
  );
}

export default Chart;   