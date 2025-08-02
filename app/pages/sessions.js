import Navbar from '@/components/Navbar';

export default function Sessions() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <main className="p-4">
        <h1 className="text-2xl font-bold">Focus Sessions</h1>
        <p className="text-gray-600">List of past focus sessions will go here.</p>
      </main>
    </div>
  );
}
