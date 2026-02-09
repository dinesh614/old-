import { Chart } from "primereact/chart";

const DonutChart = ({ labels, values }) => {
  const data = {
    labels,
    datasets: [
      {
        data: values,
        backgroundColor: [
          "#42A5F5",
          "#66BB6A",
          "#FFA726",
          "#AB47BC",
          "#EC407A",
          "#26A69A",
        ],
        borderWidth: 1,
      },
    ],
  };

  const options = {
    maintainAspectRatio: false,
    cutout: "65%",          // donut thickness
    plugins: {
      legend: {
        position: "top",
        labels: {
          boxWidth: 14,
          padding: 12,
        },
      },
    },
  };

  return (
    <div style={{ height: "260px" }}>
      <Chart type="doughnut" data={data} options={options} />
    </div>
  );
};

export default DonutChart;
