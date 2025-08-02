import Navbar from './components/Navbar';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-green-50 flex flex-col">
      <Navbar />
      <main className="flex-1 flex flex-col items-center justify-center text-center px-2">
        <h1 className="text-3xl md:text-4xl font-extrabold mb-4">Transform distraction into productivity — FocusPal has your back</h1>
        <p className="text-lg text-gray-600 mb-6 max-w-xl mx-auto">
          Track your focus time, log and analyze distractions, and get personalized focus reports.
        </p>
        <div className="flex flex-col md:flex-row gap-4 justify-center mb-8">
          <a href="/session" className="bg-blue-600 hover:bg-blue-700 active:scale-95 transition text-white px-6 py-4 rounded-xl text-xl font-extrabold shadow-lg flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-blue-300">
            <span role="img" aria-label="timer">⏱️</span> Start Focus Session
          </a>
          <a href="/dashboard" className="bg-green-600 hover:bg-green-700 active:scale-95 transition text-white px-6 py-4 rounded-xl text-xl font-extrabold shadow-lg flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-green-300">
            <span role="img" aria-label="stats">📊</span> View Stats
          </a>
        </div>
        <div className="flex flex-wrap gap-4 justify-center text-left max-w-lg mx-auto">
          <div className="bg-white p-4 rounded shadow w-48">
            <span className="font-bold text-base">Track your focus time</span>
          </div>
          <div className="bg-white p-4 rounded shadow w-48">
            <span className="font-bold text-base">Log and analyze distractions</span>
          </div>
          <div className="bg-white p-4 rounded shadow w-48">
            <span className="font-bold text-base">Get personalized focus reports</span>
          </div>
        </div>
      </main>
    </div>
  );
}



