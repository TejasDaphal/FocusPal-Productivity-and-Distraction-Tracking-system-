"use client";

import { useState } from 'react';

export default function DistractionForm() {
  const [type, setType] = useState('social media');
  const [note, setNote] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Save to localStorage instead of API
    const distractions = JSON.parse(localStorage.getItem('distractions') || '[]');
    distractions.push({ type, note, date: new Date().toISOString() });
    localStorage.setItem('distractions', JSON.stringify(distractions));
    setNote('');
  };

  return (
    <form onSubmit={handleSubmit} className="mt-4 bg-white p-4 rounded shadow">
      <div className="flex gap-2">
        <select value={type} onChange={(e) => setType(e.target.value)} className="border p-2 rounded">
          <option value="social media">Social Media</option>
          <option value="phone">Phone</option>
          <option value="chat">Chat</option>
          <option value="visitor">Visitor</option>
          <option value="other">Other</option>
        </select>
        <input
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Note"
          className="border p-2 rounded flex-1"
        />
        <button type="submit" className="bg-blue-500 text-white p-2 rounded">Log</button>
      </div>
    </form>
  );
}
