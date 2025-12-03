import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const MyChart = ({dates, sales}) => {
  const data = {
    labels: [dates[0], dates[1], dates[2], dates[3], dates[4], dates[5], dates[6]],
    datasets: [
      {
        label: "Sales",
        data: [sales[0], sales[1], sales[2], sales[3], sales[4], sales[5], sales[6]],
        borderColor: "rgba(75,192,192,1)",
        backgroundColor: "rgba(75,192,192,0.2)",
        tension: 0.4
      }
    ]
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top"
      },
      title: {
        display: true,
        text: "Weekly Sales Chart"
      }
    }
  };

  return <Line data={data} options={options} />;
};

export default MyChart;