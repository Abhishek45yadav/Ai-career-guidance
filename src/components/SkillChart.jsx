import React from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS, BarElement, CategoryScale, LinearScale, Tooltip, Legend
} from 'chart.js';

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

export default function SkillChart({ requiredSkills = [], userSkills = [] }) {
  const labels = requiredSkills;
  const lowerUser = userSkills.map(s => s.toLowerCase());
  const data = labels.map(l => lowerUser.includes(l.toLowerCase()) ? 1 : 0);
  const chartData = {
    labels,
    datasets: [{ label: 'Have skill (1 = yes)', data }]
  };
  return (
    <div style={{ maxWidth: '100%', marginTop: 8 }}>
      <Bar data={chartData} />
    </div>
  );
}