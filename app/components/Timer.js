"use client";

import { useState, useEffect, useRef } from 'react';

export default function Timer({ initialSeconds = 1500 }) {
  const [seconds, setSeconds] = useState(initialSeconds);
  const [isActive, setIsActive] = useState(false);
  const lastSavedSeconds = useRef(initialSeconds);

  // Save focus time to localStorage
  const saveFocusTime = (elapsed) => {
    if (elapsed <= 0) return;
    const today = new Date().toISOString().slice(0, 10);
    const prev = JSON.parse(localStorage.getItem('focusTimeByDay') || '{}');
    prev[today] = (prev[today] || 0) + elapsed;
    localStorage.setItem('focusTimeByDay', JSON.stringify(prev));
  };

  useEffect(() => {
    let interval = null;
    if (isActive && seconds > 0) {
      interval = setInterval(() => {
        setSeconds((secs) => secs - 1);
      }, 1000);
    } else if (!isActive && seconds !== 0) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive, seconds]);

  // Save focus time on pause or reset
  const handlePause = () => {
    setIsActive(false);
    const elapsed = lastSavedSeconds.current - seconds;
    saveFocusTime(elapsed);
    lastSavedSeconds.current = seconds;
  };

  const handleReset = () => {
    setIsActive(false);
    const elapsed = lastSavedSeconds.current - seconds;
    saveFocusTime(elapsed);
    setSeconds(initialSeconds);
    lastSavedSeconds.current = initialSeconds;
  };

  // Save focus time when timer completes
  useEffect(() => {
    if (seconds === 0 && lastSavedSeconds.current > 0) {
      saveFocusTime(lastSavedSeconds.current);
      lastSavedSeconds.current = 0;
    }
  }, [seconds]);

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60).toString().padStart(2, '0');
  // Save focus time on tab close or navigation
  useEffect(() => {
    const handleBeforeUnload = () => {
      if (isActive && seconds > 0) {
        const elapsed = lastSavedSeconds.current - seconds;
        saveFocusTime(elapsed);
        lastSavedSeconds.current = seconds;
      }
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
      // Also save on unmount
      handleBeforeUnload();
    };
  }, [isActive, seconds]);
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="text-4xl font-mono mb-2">{formatTime(seconds)}</div>
      <div className="flex gap-6 mt-4">
        <button
          onClick={() => setIsActive(true)}
          className="bg-green-500 hover:bg-green-600 active:scale-95 transition text-white px-10 py-6 rounded-2xl text-2xl font-bold shadow-xl flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-green-300"
        >
          <span role="img" aria-label="start">▶️</span> Start
        </button>
        <button
          onClick={handlePause}
          className="bg-yellow-500 hover:bg-yellow-600 active:scale-95 transition text-white px-10 py-6 rounded-2xl text-2xl font-bold shadow-xl flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-yellow-300"
        >
          <span role="img" aria-label="pause">⏸️</span> Pause
        </button>
        <button
          onClick={handleReset}
          className="bg-red-500 hover:bg-red-600 active:scale-95 transition text-white px-10 py-6 rounded-2xl text-2xl font-bold shadow-xl flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-red-300"
        >
          <span role="img" aria-label="reset">🔄</span> Reset
        </button>
      </div>
    </div>
  );
}
