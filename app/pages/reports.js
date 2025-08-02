import Navbar from '@/components/Navbar';
import ReportChart from '@/components/ReportChart';

export default function Reports() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <main className="p-4">
        <h1 className="text-2xl font-bold mb-4">Reports</h1>
        <ReportChart />
      </main>
    </div>
  );
}
