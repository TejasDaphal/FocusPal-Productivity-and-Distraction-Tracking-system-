import Navbar from '../components/Navbar';
import ReportChart from '../components/ReportChart';

export default function ReportsPage() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <main className="p-4 max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold mb-4">Reports & Analytics</h1>
        <ReportChart />
        <div className="mt-6 text-gray-400">[More charts and analytics here]</div>
        <button className="mt-6 bg-blue-500 text-white px-4 py-2 rounded">Download PDF</button>
      </main>
    </div>
  );
}
