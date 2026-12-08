import { ArcElement, type ChartData, Chart as ChartJS, type ChartOptions, Legend, Title, Tooltip } from 'chart.js';
import { Pie } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend, Title);

interface DiagnosesChartProps {
  diagnoses: {
    name: string;
    count: number;
  }[];
}

const chartColors = ['#2563eb', '#0d9488', '#7c3aed', '#ea580c', '#db2777', '#65a30d', '#64748b'];

const options: ChartOptions<'pie'> = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: true,
      position: 'right',
    },
    title: {
      display: true,
      text: 'Распределение приёмов по диагнозам',
      font: {
        size: 16,
      },
    },
    tooltip: {
      callbacks: {
        label: (context) => {
          const value = Number(context.raw);
          const total = context.dataset.data.reduce((sum, item) => sum + Number(item), 0);
          const percentage = total > 0 ? (value / total) * 100 : 0;

          return `${context.label}: ${value} (${percentage.toFixed(1)}%)`;
        },
      },
    },
  },
};

export const DiagnosesChart = ({ diagnoses }: DiagnosesChartProps) => {
  const visibleDiagnoses = diagnoses.slice(0, 6);
  const otherDiagnoses = diagnoses.slice(6);
  const otherCount = otherDiagnoses.reduce((total, diagnosis) => total + diagnosis.count, 0);

  const chartItems = [...visibleDiagnoses, ...(otherCount > 0 ? [{ name: 'Другие', count: otherCount }] : [])];

  const data: ChartData<'pie', number[], string> = {
    labels: chartItems.map((diagnosis) => diagnosis.name),
    datasets: [
      {
        label: 'Количество приёмов',
        data: chartItems.map((diagnosis) => diagnosis.count),
        backgroundColor: chartItems.map((_, index) => chartColors[index % chartColors.length]),
        borderColor: '#ffffff',
        borderWidth: 2,
      },
    ],
  };

  return (
    <div className="h-80">
      <Pie options={options} data={data} />
    </div>
  );
};
