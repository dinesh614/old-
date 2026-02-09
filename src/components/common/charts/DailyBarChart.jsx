import { Chart } from "primereact/chart";

const DailyBarChart = ({ data }) => {
  const chartData = {
    labels: [
      "Opening Balance",
      "Today Buy",
      "Today Sell",
      "Today Profit",
      "Today Loss",
    ],
    datasets: [
      {
        label: "Amount",
        backgroundColor: [
          "#42A5F5", // opening
          "#EC407A", // buy
          "#42A5F5", // sell
          "#66BB6A", // profit
          "#FFA726", // loss
        ],
        data: [
          data.openingBalance,
          data.todayBuy,
          data.todaySell,
          data.todayProfit,
          data.todayLoss,
        ],
      },
    ],
  };

  const options = {
    indexAxis: "y", // 🔥 horizontal bar
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
    },
    scales: {
      x: {
        beginAtZero: true,
      },
    },
  };

  return (
    <div style={{ height: "220px" }}>
      <Chart type="bar" data={chartData} options={options} />
    </div>
  );
};

export default DailyBarChart;
