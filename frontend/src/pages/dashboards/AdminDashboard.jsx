import { useState, useEffect } from 'react';
import adminService from '../../services/adminService';
import StatCard from '../../components/dashboard/StatCard';
import Loader from '../../components/common/Loader';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState(null);
  const [mentors, setMentors] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (activeTab === 'overview') loadStats();
    if (activeTab === 'mentors') loadMentors();
    if (activeTab === 'users') loadUsers();
  }, [activeTab]);

  const loadStats = async () => {
    const data = await adminService.getOverview();
    setStats(data);
  };

  const loadMentors = async () => {
    setLoading(true);
    const data = await adminService.getMentors();
    setMentors(data);
    setLoading(false);
  };

  const loadUsers = async () => {
    setLoading(true);
    const data = await adminService.getUsers();
    setUsers(data);
    setLoading(false);
  };

  const handleApprove = async (id) => {
    if(!confirm("Approve this mentor?")) return;
    await adminService.approveMentor(id);
    loadMentors();
  };

  const handleDelete = async (id) => {
    if(!confirm("Delete/Block this mentor?")) return;
    await adminService.deleteMentor(id);
    loadMentors();
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen">
      <aside className="w-full md:w-64 bg-dark-800 border-r border-dark-700 p-6">
        <h3 className="text-xl font-bold text-white mb-8">Admin Panel</h3>
        <nav className="space-y-2">
          {['overview', 'mentors', 'users'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`w-full text-left px-4 py-3 rounded-lg capitalize transition ${
                activeTab === tab ? 'bg-primary-600 text-white' : 'text-slate-400 hover:bg-dark-700'
              }`}
            >
              {tab}
            </button>
          ))}
        </nav>
      </aside>

      <main className="flex-1 p-8">
        {activeTab === 'overview' && stats && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard title="Total Users" count={stats.totalUsers} />
            <StatCard title="Total Mentors" count={stats.totalMentors} />
            <StatCard title="Approved Mentors" count={stats.totalApprovedMentors} />
            <StatCard title="Total Earnings" count={`LKR ${stats.totalEarnings}`} />
          </div>
        )}

        {activeTab === 'mentors' && (
          <div className="bg-dark-800 rounded-xl border border-dark-700 overflow-hidden">
            <h2 className="text-xl font-bold p-6 border-b border-dark-700">Mentor Management</h2>
            {loading ? <Loader /> : (
              <table className="w-full text-left">
                <thead className="bg-dark-900 text-slate-400">
                  <tr>
                    <th className="p-4">Name</th>
                    <th className="p-4">Email</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {mentors.map((m) => (
                    <tr key={m._id} className="border-t border-dark-700">
                      <td className="p-4 text-white">{m.user?.name}</td>
                      <td className="p-4 text-slate-400">{m.user?.email}</td>
                      <td className="p-4">
                        <span className={`px-2 py-1 rounded text-xs ${
                          m.status === 'APPROVED' ? 'bg-green-900 text-green-400' : 
                          m.status === 'PENDING' ? 'bg-yellow-900 text-yellow-400' : 'bg-red-900 text-red-400'
                        }`}>
                          {m.status}
                        </span>
                      </td>
                      <td className="p-4 space-x-2">
                        {m.status === 'PENDING' && (
                          <button onClick={() => handleApprove(m._id)} className="text-green-500 hover:underline">Approve</button>
                        )}
                        <button onClick={() => handleDelete(m._id)} className="text-red-500 hover:underline">Block</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
        {activeTab === 'users' && (
           <div className="bg-dark-800 rounded-xl border border-dark-700 overflow-hidden">
             <h2 className="text-xl font-bold p-6 border-b border-dark-700">Registered Users</h2>
             {loading ? <Loader /> : (
               <ul className="divide-y divide-dark-700">
                 {users.map(u => (
                   <li key={u._id} className="p-4 flex justify-between">
                     <div>
                       <p className="text-white font-medium">{u.name}</p>
                       <p className="text-sm text-slate-500">{u.email}</p>
                     </div>
                     <span className="text-slate-400 text-sm">{u.role}</span>
                   </li>
                 ))}
               </ul>
             )}
           </div>
        )}
      </main>
    </div>
  );
};
export default AdminDashboard;