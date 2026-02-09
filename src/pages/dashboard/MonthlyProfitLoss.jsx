import { Chart } from "primereact/chart";
import { monthlyProfitLoss } from "./mockData";

const MonthlyProfitLoss = () => {
  const data = {
    labels: monthlyProfitLoss.labels,
    datasets: [
      {
        label: "Capital",
        backgroundColor: "#42A5F5",
        data: monthlyProfitLoss.capital,
      },
      {
        label: "Profit",
        backgroundColor: "#66BB6A",
        data: monthlyProfitLoss.profit,
      },
      {
        label: "Loss",
        backgroundColor: "#FFA726",
        data: monthlyProfitLoss.loss,
      },
    ],
  };

  const options = {
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top",
      },
    },
    scales: {
      x: {
        stacked: false, // ❗ keep false for side-by-side bars
      },
      y: {
        beginAtZero: true,
      },
    },
  };

  return (
    <div style={{ height: "420px" }}>
      <Chart type="bar" data={data} options={options} />
    </div>
  );
};

export default MonthlyProfitLoss;
