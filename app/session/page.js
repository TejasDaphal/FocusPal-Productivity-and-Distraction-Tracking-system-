"use client";

import Navbar from '../components/Navbar';
import Timer from '../components/Timer';
import DistractionForm from '../components/DistractionForm';
import { useState } from 'react';

export default function SessionPage() {
  const [customMinutes, setCustomMinutes] = useState(60); // Default to 60 min
  const [timerKey, setTimerKey] = useState(0);
  const [inputActive, setInputActive] = useState(false);
  const [showTips, setShowTips] = useState(false);

  const handleStart = () => {
    setTimerKey((k) => k + 1);
    setInputActive(false);
    setShowTips(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-green-100 flex flex-col">
      <Navbar />
      <main className="p-6 max-w-xl mx-auto flex-1 flex flex-col items-center justify-center">
        <h1 className="text-4xl font-extrabold mb-6 text-blue-700">Start Focus Session</h1>
        <div className="mb-6 flex items-center gap-4 bg-white rounded-xl shadow-lg p-4">
          <label className="font-bold text-lg text-gray-700">Session Length:</label>
          <input
            type="number"
            min={1}
            max={180}
            value={customMinutes}
            onFocus={() => setInputActive(true)}
            onBlur={() => setInputActive(false)}
            onChange={e => setCustomMinutes(Number(e.target.value))}
            className={`border-2 p-3 rounded-lg w-24 text-xl font-bold transition-all duration-200 ${inputActive ? 'border-blue-500 ring-2 ring-blue-200' : 'border-gray-300'}`}
          />
          <span className="text-lg font-semibold">minutes</span>
          <button
            onClick={handleStart}
            className="ml-2 bg-blue-600 hover:bg-blue-700 active:scale-95 transition text-white px-6 py-3 rounded-xl text-xl font-bold shadow-xl flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-blue-300"
          >
            <span role="img" aria-label="timer">⏱️</span> Set & Start
          </button>
        </div>
        <div className="w-full mb-8">
          <Timer key={timerKey} initialSeconds={customMinutes * 60} />
        </div>
        <div className="w-full">
          <DistractionForm />
        </div>
        <div className="flex gap-6 mt-8">
          <button className="bg-yellow-500 hover:bg-yellow-600 active:scale-95 transition text-white px-6 py-3 rounded-xl shadow font-bold text-lg">Pause</button>
          <button className="bg-red-500 hover:bg-red-600 active:scale-95 transition text-white px-6 py-3 rounded-xl shadow font-bold text-lg">End Session</button>
        </div>
        {showTips && (
          <div className="mt-10 bg-white rounded-xl shadow-lg p-6 w-full text-left">
            <h2 className="text-xl font-bold mb-2 text-blue-600">Pro Tips for Focus</h2>
            <ul className="list-disc pl-6 text-gray-700 space-y-1">
              <li>Mute notifications and silence your phone.</li>
              <li>Close unused tabs and apps.</li>
              <li>Set a clear goal for this session.</li>
              <li>Log distractions as soon as they happen.</li>
              <li>Take short breaks between sessions.</li>
            </ul>
          </div>
        )}
      </main>
    </div>
  );
}
