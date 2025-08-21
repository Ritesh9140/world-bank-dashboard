import React from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const LineChart = ({ data, title, yAxisLabel }) => {
  if (!data || !data.datasets || !data.labels) {
    return <div className="text-center p-4">No data available</div>;
  }
  
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: title || data.indicator || 'Chart',
        font: {
          size: 16,
        },
      },
    },
    scales: {
      y: {
        title: {
          display: true,
          text: yAxisLabel || '',
          font: {
            size: 14,
          },
        },
      },
      x: {
        title: {
          display: true,
          text: 'Year',
          font: {
            size: 14,
          },
        },
      },
    },
  };

  return (
    <div className="w-full h-80 p-4">
      <Line data={data} options={options} />
    </div>
  );
};

export default LineChart;