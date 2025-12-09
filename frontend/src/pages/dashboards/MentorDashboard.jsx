import { useState, useEffect } from 'react';
import mentorService from '../../services/mentorService';
import CreateSessionForm from '../../components/dashboard/CreateSessionForm';
import MentorProfileForm from '../../components/dashboard/MentorProfileForm';

const MentorDashboard = () => {
  const [activeTab, setActiveTab] = useState('sessions');
  const [sessions, setSessions] = useState([]);
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    if (activeTab === 'sessions') loadSessions();
    if (activeTab === 'bookings') loadBookings();
  }, [activeTab]);

  const loadSessions = () => mentorService.getMySessions().then(setSessions).catch(console.error);
  const loadBookings = () => mentorService.getMyBookings().then(setBookings).catch(console.error);

  const tabs = [
    { id: 'sessions', label: 'My Sessions' },
    { id: 'create', label: '+ Create Session' },
    { id: 'bookings', label: 'My Bookings' },
    { id: 'profile', label: 'Edit Profile' },
  ];

  return (
    <div className="flex flex-col md:flex-row min-h-screen">
      <aside className="w-full md:w-64 bg-dark-800 border-r border-dark-700 p-6">
        <h3 className="text-xl font-bold text-white mb-8">Mentor Panel</h3>
        <nav className="space-y-2">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full text-left px-4 py-3 rounded-lg transition ${activeTab === tab.id ? 'bg-primary-600 text-white' : 'text-slate-400 hover:bg-dark-700'}`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </aside>

      <main className="flex-1 p-8">
        {activeTab === 'sessions' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sessions.map(s => (
              <div key={s._id} className="bg-dark-800 p-6 rounded-xl border border-dark-700">
                <h4 className="font-bold text-lg mb-2">{s.title}</h4>
                <p className="text-slate-400 text-sm mb-4">{new Date(s.startTime).toLocaleString()}</p>
                <div className="flex justify-between items-center">
                  <span className="text-primary-400 font-bold">LKR {s.price}</span>
                  <span className="px-2 py-1 bg-dark-900 rounded text-xs text-slate-300">{s.status}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'create' && <CreateSessionForm onSuccess={() => setActiveTab('sessions')} />}
        {activeTab === 'profile' && <MentorProfileForm />}
        
        {activeTab === 'bookings' && (
          <div className="bg-dark-800 rounded-xl border border-dark-700 overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-dark-900 text-slate-400">
                <tr><th className="p-4">User</th><th className="p-4">Session</th><th className="p-4">Status</th></tr>
              </thead>
              <tbody>
                {bookings.map(b => (
                  <tr key={b._id} className="border-t border-dark-700">
                    <td className="p-4">{b.user?.name}</td>
                    <td className="p-4">{b.session?.title}</td>
                    <td className="p-4"><span className="text-green-400">{b.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
};
export default MentorDashboard;