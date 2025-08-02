"use client";
import { useEffect, useState } from 'react';
import { Pie } from 'react-chartjs-2';
import { Chart, ArcElement, Tooltip, Legend } from 'chart.js';
Chart.register(ArcElement, Tooltip, Legend);

export default function ReportChart() {
  const [data, setData] = useState([]);

  // Poll for new data every 5 seconds from localStorage
  useEffect(() => {
    let isMounted = true;
    const fetchData = () => {
      const distractions = JSON.parse(localStorage.getItem('distractions') || '[]');
      if (isMounted) setData(distractions);
    };
    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => { isMounted = false; clearInterval(interval); };
  }, []);

  // Count types for pie chart
  const typeCounts = data.reduce((acc, d) => {
    acc[d.type] = (acc[d.type] || 0) + 1;
    return acc;
  }, {});
  const chartData = {
    labels: Object.keys(typeCounts),
    datasets: [
      {
        label: 'Distractions',
        data: Object.values(typeCounts),
        backgroundColor: [
          '#60a5fa', '#34d399', '#fbbf24', '#f87171', '#a78bfa', '#f472b6', '#facc15', '#4ade80'
        ],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="font-bold mb-2">Distraction Types</h2>
      {Object.keys(typeCounts).length === 0 ? (
        <div className="text-gray-400">No data</div>
      ) : (
        <Pie data={chartData} />
      )}
    </div>
  );
}
