import {
  CategoryScale,
  type ChartData,
  Chart as ChartJS,
  type ChartOptions,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  Title,
  Tooltip,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

interface AppointmentsChartProps {
  labels: string[];
  values: number[];
}

const options: ChartOptions<'line'> = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: true,
      position: 'top',
    },
    title: {
      display: true,
      text: 'Динамика приёмов',
      font: {
        size: 16,
      },
    },
    tooltip: {
      callbacks: {
        label: (context) => `Количество приёмов: ${context.parsed.y}`,
      },
    },
  },
  scales: {
    x: {
      title: {
        display: true,
        text: 'Месяц',
      },
    },
    y: {
      beginAtZero: true,
      ticks: {
        precision: 0,
      },
      title: {
        display: true,
        text: 'Количество приёмов',
      },
    },
  },
};

export const AppointmentsChart = ({ labels, values }: AppointmentsChartProps) => {
  const data: ChartData<'line', number[], string> = {
    labels,
    datasets: [
      {
        label: 'Приёмы',
        data: values,
        borderColor: '#2563eb',
        backgroundColor: 'rgba(37, 99, 235, 0.12)',
        pointBackgroundColor: '#2563eb',
        pointRadius: 4,
        pointHoverRadius: 6,
        borderWidth: 2,
        tension: 0.3,
        fill: true,
      },
    ],
  };

  return (
    <div className="h-80">
      <Line options={options} data={data} />
    </div>
  );
};
