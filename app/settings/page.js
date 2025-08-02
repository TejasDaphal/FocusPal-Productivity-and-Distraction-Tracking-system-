import Navbar from '../components/Navbar';

export default function SettingsPage() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <main className="p-4 max-w-xl mx-auto">
        <h1 className="text-2xl font-bold mb-4">Settings</h1>
        <div className="bg-white p-4 rounded shadow space-y-4">
          <div>
            <label className="block font-medium mb-1">Preferred Focus Duration</label>
            <input type="number" className="border p-2 rounded w-full" placeholder="25 (minutes)" />
          </div>
          <div>
            <label className="block font-medium mb-1">Custom Distraction Types</label>
            <input type="text" className="border p-2 rounded w-full" placeholder="e.g. Social Media, Phone, Visitor" />
          </div>
          <div>
            <label className="block font-medium mb-1">Reminder Nudges</label>
            <input type="text" className="border p-2 rounded w-full" placeholder="e.g. Stay focused!" />
          </div>
        </div>
      </main>
    </div>
  );
}
