"use client";
import Link from 'next/link';

export default function Navbar() {
  return (
   <nav className="bg-white shadow-lg p-6 flex justify-between items-center">
  <div className="font-extrabold text-4xl text-blue-700 tracking-wide drop-shadow-lg">
    FocusPal
  </div>
  <div className="hidden md:flex space-x-10 items-center">
    <Link href="/" className="text-gray-700 hover:text-blue-600 transition text-xl font-bold px-1">Home</Link>
    <Link href="/dashboard" className="text-gray-700 hover:text-blue-600 transition text-xl font-bold px-1">Dashboard</Link>
    <Link href="/session" className="text-gray-700 hover:text-blue-600 transition text-xl font-bold px-1">Start Session</Link>
    <Link href="/log" className="text-gray-700 hover:text-blue-600 transition text-xl font-bold px-1">Distraction Log</Link>
    <Link href="/reports" className="text-gray-700 hover:text-blue-600 transition text-xl font-bold px-1">Reports</Link>
    {/* Settings option removed */}
    
  </div>
    
</nav>



  );
}
