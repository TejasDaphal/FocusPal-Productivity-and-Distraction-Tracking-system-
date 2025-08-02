"use client";
import Navbar from '../components/Navbar';
import { useEffect, useState } from 'react';

export default function Dashboard() {
  const [distractions, setDistractions] = useState([]);
  const [focusTime, setFocusTime] = useState(0);

  useEffect(() => {
    const fetchData = () => {
      const data = JSON.parse(localStorage.getItem('distractions') || '[]');
      setDistractions(data);
      const today = new Date().toISOString().slice(0, 10);
      const focusByDay = JSON.parse(localStorage.getItem('focusTimeByDay') || '{}');
      setFocusTime(focusByDay[today] || 0);
    };
    fetchData();
    const interval = setInterval(fetchData, 1000);
    return () => clearInterval(interval);
  }, []);

  // Calculate today's stats
  const today = new Date().toISOString().slice(0, 10);
  const todayDistractions = distractions.filter(d => (d.date || '').slice(0, 10) === today);
  const distractionTypes = todayDistractions.reduce((acc, d) => {
    acc[d.type] = (acc[d.type] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <main className="p-10 max-w-7xl mx-auto">
        <h1 className="text-5xl font-extrabold mb-10">Dashboard</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-10">
          <div className="bg-white p-10 rounded-2xl shadow-2xl">
            <div className="text-2xl text-gray-500 mb-2">Today's Focus Time</div>
            <div className="text-5xl font-mono font-extrabold">{Math.floor(focusTime / 60)}h {focusTime % 60}m</div>
          </div>
          <div className="bg-white p-10 rounded-2xl shadow-2xl">
            <div className="text-2xl text-gray-500 mb-2">Distractions Logged</div>
            <div className="text-5xl font-mono font-extrabold">{todayDistractions.length}</div>
          </div>
        </div>
        <div className="bg-white p-10 rounded-2xl shadow-2xl mb-10">
          <div className="text-2xl text-gray-500 mb-4">Distraction Types</div>
          <ul className="text-xl">
            {Object.entries(distractionTypes).length === 0 && <li className="text-gray-400">No data</li>}
            {Object.entries(distractionTypes).map(([type, count]) => (
              <li key={type} className="mb-2 font-bold text-blue-600">{type}: {count}</li>
            ))}
          </ul>
        </div>
        <div className="flex gap-8">
          <a href="/session" className="bg-blue-600 hover:bg-blue-700 active:scale-95 transition text-white px-12 py-6 rounded-2xl text-3xl font-extrabold shadow-xl flex items-center gap-4 focus:outline-none focus:ring-2 focus:ring-blue-300">
            <span role="img" aria-label="timer">⏱️</span> Start Focus Session
          </a>
          <a href="/reports" className="bg-green-600 hover:bg-green-700 active:scale-95 transition text-white px-12 py-6 rounded-2xl text-3xl font-extrabold shadow-xl flex items-center gap-4 focus:outline-none focus:ring-2 focus:ring-green-300">
            <span role="img" aria-label="stats">📊</span> Review Reports
          </a>
        </div>
      </main>
    </div>
  );
}
