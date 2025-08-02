"use client";
import Navbar from '../components/Navbar';
import { useEffect, useState } from 'react';

export default function LogPage() {
  const [distractions, setDistractions] = useState([]);

  useEffect(() => {
    const fetchData = () => {
      const data = JSON.parse(localStorage.getItem('distractions') || '[]');
      setDistractions(data);
    };
    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <main className="p-8 max-w-6xl mx-auto">
        <h1 className="text-4xl font-extrabold mb-8">Distraction Log</h1>
        <div className="bg-white p-8 rounded-2xl shadow-2xl">
          <div className="overflow-x-auto">
            <table className="min-w-full text-xl">
              <thead>
                <tr>
                  <th className="px-4 py-3 text-left">Date</th>
                  <th className="px-4 py-3 text-left">Type</th>
                  <th className="px-4 py-3 text-left">Note</th>
                </tr>
              </thead>
              <tbody>
                {distractions.length === 0 ? (
                  <tr className="text-gray-400">
                    <td colSpan={3} className="text-center py-8 text-2xl">No distractions logged yet.</td>
                  </tr>
                ) : (
                  distractions.map((d, i) => (
                    <tr key={i}>
                      <td className="px-4 py-3 font-mono text-lg">{new Date(d.date).toLocaleString()}</td>
                      <td className="px-4 py-3 font-bold text-blue-600 text-lg">{d.type}</td>
                      <td className="px-4 py-3 text-lg">{d.note}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
