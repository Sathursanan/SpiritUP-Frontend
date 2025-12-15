// import { useState, useEffect } from 'react';
// import adminService from '../../services/adminService';
// import StatCard from '../../components/dashboard/StatCard';
// import Loader from '../../components/common/Loader';

// const AdminDashboard = () => {
//   const [activeTab, setActiveTab] = useState('overview');
//   const [stats, setStats] = useState(null);
//   const [mentors, setMentors] = useState([]);
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(false);

//   useEffect(() => {
//     if (activeTab === 'overview') loadStats();
//     if (activeTab === 'mentors') loadMentors();
//     if (activeTab === 'users') loadUsers();
//   }, [activeTab]);

//   const loadStats = async () => {
//     const data = await adminService.getOverview();
//     setStats(data);
//   };

//   const loadMentors = async () => {
//     setLoading(true);
//     const data = await adminService.getMentors();
//     setMentors(data);
//     setLoading(false);
//   };

//   const loadUsers = async () => {
//     setLoading(true);
//     const data = await adminService.getUsers();
//     setUsers(data);
//     setLoading(false);
//   };

//   const handleApprove = async (id) => {
//     if(!confirm("Approve this mentor?")) return;
//     await adminService.approveMentor(id);
//     loadMentors();
//   };

//   const handleDelete = async (id) => {
//     if(!confirm("Delete/Block this mentor?")) return;
//     await adminService.deleteMentor(id);
//     loadMentors();
//   };

//   return (
//     <div className="flex flex-col md:flex-row min-h-screen">
//       <aside className="w-full md:w-64 bg-dark-800 border-r border-dark-700 p-6">
//         <h3 className="text-xl font-bold text-white mb-8">Admin Panel</h3>
//         <nav className="space-y-2">
//           {['overview', 'mentors', 'users'].map((tab) => (
//             <button
//               key={tab}
//               onClick={() => setActiveTab(tab)}
//               className={`w-full text-left px-4 py-3 rounded-lg capitalize transition ${
//                 activeTab === tab ? 'bg-primary-600 text-white' : 'text-slate-400 hover:bg-dark-700'
//               }`}
//             >
//               {tab}
//             </button>
//           ))}
//         </nav>
//       </aside>

//       <main className="flex-1 p-8">
//         {activeTab === 'overview' && stats && (
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//             <StatCard title="Total Users" count={stats.totalUsers} />
//             <StatCard title="Total Mentors" count={stats.totalMentors} />
//             <StatCard title="Approved Mentors" count={stats.totalApprovedMentors} />
//             <StatCard title="Total Earnings" count={`LKR ${stats.totalEarnings}`} />
//           </div>
//         )}

//         {activeTab === 'mentors' && (
//           <div className="bg-dark-800 rounded-xl border border-dark-700 overflow-hidden">
//             <h2 className="text-xl font-bold p-6 border-b border-dark-700">Mentor Management</h2>
//             {loading ? <Loader /> : (
//               <table className="w-full text-left">
//                 <thead className="bg-dark-900 text-slate-400">
//                   <tr>
//                     <th className="p-4">Name</th>
//                     <th className="p-4">Email</th>
//                     <th className="p-4">Status</th>
//                     <th className="p-4">Actions</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {mentors.map((m) => (
//                     <tr key={m._id} className="border-t border-dark-700">
//                       <td className="p-4 text-white">{m.user?.name}</td>
//                       <td className="p-4 text-slate-400">{m.user?.email}</td>
//                       <td className="p-4">
//                         <span className={`px-2 py-1 rounded text-xs ${
//                           m.status === 'APPROVED' ? 'bg-green-900 text-green-400' : 
//                           m.status === 'PENDING' ? 'bg-yellow-900 text-yellow-400' : 'bg-red-900 text-red-400'
//                         }`}>
//                           {m.status}
//                         </span>
//                       </td>
//                       <td className="p-4 space-x-2">
//                         {m.status === 'PENDING' && (
//                           <button onClick={() => handleApprove(m._id)} className="text-green-500 hover:underline">Approve</button>
//                         )}
//                         <button onClick={() => handleDelete(m._id)} className="text-red-500 hover:underline">Block</button>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             )}
//           </div>
//         )}
//         {activeTab === 'users' && (
//            <div className="bg-dark-800 rounded-xl border border-dark-700 overflow-hidden">
//              <h2 className="text-xl font-bold p-6 border-b border-dark-700">Registered Users</h2>
//              {loading ? <Loader /> : (
//                <ul className="divide-y divide-dark-700">
//                  {users.map(u => (
//                    <li key={u._id} className="p-4 flex justify-between">
//                      <div>
//                        <p className="text-white font-medium">{u.name}</p>
//                        <p className="text-sm text-slate-500">{u.email}</p>
//                      </div>
//                      <span className="text-slate-400 text-sm">{u.role}</span>
//                    </li>
//                  ))}
//                </ul>
//              )}
//            </div>
//         )}
//       </main>
//     </div>
//   );
// };
// export default AdminDashboard;




// // src/pages/admin/AdminDashboard.jsx
// import { useState, useEffect } from 'react';
// import adminService from '../../services/adminService';
// import StatCard from '../../components/dashboard/StatCard';
// import Loader from '../../components/common/Loader';
// import AdminAiChat from '../admin/AdminAiChat';

// const AdminDashboard = () => {
//   const [activeTab, setActiveTab] = useState('overview');
//   const [stats, setStats] = useState(null);
//   const [mentors, setMentors] = useState([]);
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(false);

//   // New: central tab config so labels look nice
//   const tabs = [
//     { id: 'overview', label: 'Overview' },
//     { id: 'mentors', label: 'Mentors' },
//     { id: 'users', label: 'Users' },
//     { id: 'aiChat', label: 'AI Chat' },
//   ];

//   useEffect(() => {
//     if (activeTab === 'overview') loadStats();
//     if (activeTab === 'mentors') loadMentors();
//     if (activeTab === 'users') loadUsers();
//     // aiChat tab loads inside AdminAiChat itself
//   }, [activeTab]);

//   const loadStats = async () => {
//     const data = await adminService.getOverview();
//     setStats(data);
//   };

//   const loadMentors = async () => {
//     setLoading(true);
//     const data = await adminService.getMentors();
//     setMentors(data);
//     setLoading(false);
//   };

//   const loadUsers = async () => {
//     setLoading(true);
//     const data = await adminService.getUsers();
//     setUsers(data);
//     setLoading(false);
//   };

//   const handleApprove = async (id) => {
//     if (!confirm('Approve this mentor?')) return;
//     await adminService.approveMentor(id);
//     loadMentors();
//   };

//   const handleDelete = async (id) => {
//     if (!confirm('Delete/Block this mentor?')) return;
//     await adminService.deleteMentor(id);
//     loadMentors();
//   };

//   return (
//     <div className="flex flex-col md:flex-row min-h-screen">
//       <aside className="w-full md:w-64 bg-dark-800 border-r border-dark-700 p-6">
//         <h3 className="text-xl font-bold text-white mb-8">Admin Panel</h3>
//         <nav className="space-y-2">
//           {tabs.map((tab) => (
//             <button
//               key={tab.id}
//               onClick={() => setActiveTab(tab.id)}
//               className={`w-full text-left px-4 py-3 rounded-lg transition ${
//                 activeTab === tab.id
//                   ? 'bg-primary-600 text-white'
//                   : 'text-slate-400 hover:bg-dark-700'
//               }`}
//             >
//               {tab.label}
//             </button>
//           ))}
//         </nav>
//       </aside>

//       <main className="flex-1 p-8 space-y-6">
//         {activeTab === 'overview' && stats && (
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//             <StatCard title="Total Users" count={stats.totalUsers} />
//             <StatCard title="Total Mentors" count={stats.totalMentors} />
//             <StatCard
//               title="Approved Mentors"
//               count={stats.totalApprovedMentors}
//             />
//             <StatCard
//               title="Total Earnings"
//               count={`LKR ${stats.totalEarnings}`}
//             />
//           </div>
//         )}

//         {activeTab === 'mentors' && (
//           <div className="bg-dark-800 rounded-xl border border-dark-700 overflow-hidden">
//             <h2 className="text-xl font-bold p-6 border-b border-dark-700">
//               Mentor Management
//             </h2>
//             {loading ? (
//               <Loader />
//             ) : (
//               <table className="w-full text-left">
//                 <thead className="bg-dark-900 text-slate-400">
//                   <tr>
//                     <th className="p-4">Name</th>
//                     <th className="p-4">Email</th>
//                     <th className="p-4">Status</th>
//                     <th className="p-4">Actions</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {mentors.map((m) => (
//                     <tr key={m._id} className="border-t border-dark-700">
//                       <td className="p-4 text-white">{m.user?.name}</td>
//                       <td className="p-4 text-slate-400">{m.user?.email}</td>
//                       <td className="p-4">
//                         <span
//                           className={`px-2 py-1 rounded text-xs ${
//                             m.status === 'APPROVED'
//                               ? 'bg-green-900 text-green-400'
//                               : m.status === 'PENDING'
//                               ? 'bg-yellow-900 text-yellow-400'
//                               : 'bg-red-900 text-red-400'
//                           }`}
//                         >
//                           {m.status}
//                         </span>
//                       </td>
//                       <td className="p-4 space-x-2">
//                         {m.status === 'PENDING' && (
//                           <button
//                             onClick={() => handleApprove(m._id)}
//                             className="text-green-500 hover:underline"
//                           >
//                             Approve
//                           </button>
//                         )}
//                         <button
//                           onClick={() => handleDelete(m._id)}
//                           className="text-red-500 hover:underline"
//                         >
//                           Block
//                         </button>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             )}
//           </div>
//         )}

//         {activeTab === 'users' && (
//           <div className="bg-dark-800 rounded-xl border border-dark-700 overflow-hidden">
//             <h2 className="text-xl font-bold p-6 border-b border-dark-700">
//               Registered Users
//             </h2>
//             {loading ? (
//               <Loader />
//             ) : (
//               <ul className="divide-y divide-dark-700">
//                 {users.map((u) => (
//                   <li key={u._id} className="p-4 flex justify-between">
//                     <div>
//                       <p className="text-white font-medium">{u.name}</p>
//                       <p className="text-sm text-slate-500">{u.email}</p>
//                     </div>
//                     <span className="text-slate-400 text-sm">{u.role}</span>
//                   </li>
//                 ))}
//               </ul>
//             )}
//           </div>
//         )}

//         {activeTab === 'aiChat' && (
//           <div>
//             <h2 className="text-xl font-bold mb-4 text-white">
//               AI Chat Monitoring
//             </h2>
//             <AdminAiChat />
//           </div>
//         )}
//       </main>
//     </div>
//   );
// };

// export default AdminDashboard;







// src/pages/admin/AdminDashboard.jsx
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion'; // Animation library
import { ToastContainer, toast } from 'react-toastify'; // Notification library
import 'react-toastify/dist/ReactToastify.css';

// Icons
import { 
  LayoutDashboard, 
  GraduationCap, 
  Users, 
  MessageSquare, 
  CheckCircle, 
  XCircle, 
  MoreHorizontal,
  DollarSign
} from 'lucide-react';

import adminService from '../../services/adminService';
import StatCard from '../../components/dashboard/StatCard';
import Loader from '../../components/common/Loader';
import AdminAiChat from '../admin/AdminAiChat';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState(null);
  const [mentors, setMentors] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  // Updated Tab Config with Icons
  const tabs = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'mentors', label: 'Mentors', icon: GraduationCap },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'aiChat', label: 'AI Chat', icon: MessageSquare },
  ];

  useEffect(() => {
    // Error handling wrapper for loading data
    const loadData = async () => {
      try {
        if (activeTab === 'overview') await loadStats();
        if (activeTab === 'mentors') await loadMentors();
        if (activeTab === 'users') await loadUsers();
      } catch (error) {
        toast.error("Failed to load data");
      }
    };
    loadData();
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
    // Replaced confirm() with Toast logic
    try {
      await adminService.approveMentor(id);
      toast.success("Mentor approved successfully!");
      loadMentors(); // Refresh list
    } catch (err) {
      toast.error("Failed to approve mentor.");
    }
  };

  const handleDelete = async (id) => {
    // Simple confirmation toast or logic
    if (window.confirm('Are you sure you want to block/delete this mentor?')) {
      try {
        await adminService.deleteMentor(id);
        toast.info("Mentor blocked/deleted.");
        loadMentors();
      } catch (err) {
        toast.error("Action failed.");
      }
    }
  };

  // Animation variants for content
  const contentVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
    exit: { opacity: 0, y: -20, transition: { duration: 0.2 } }
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-dark-900 text-slate-200">
      {/* Toast Notification Container */}
      <ToastContainer position="top-right" theme="dark" />

      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-dark-800 border-r border-dark-700 p-6 flex flex-col">
        <div className="flex items-center gap-3 mb-10 text-primary-500">
          <LayoutDashboard size={28} />
          <h3 className="text-xl font-bold text-white tracking-wide">Admin Panel</h3>
        </div>
        
        <nav className="space-y-2 flex-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                activeTab === tab.id
                  ? 'bg-primary-600 text-white shadow-lg shadow-primary-900/20'
                  : 'text-slate-400 hover:bg-dark-700 hover:text-white'
              }`}
            >
              <tab.icon size={20} className={activeTab === tab.id ? 'animate-pulse' : ''} />
              <span className="font-medium">{tab.label}</span>
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <AnimatePresence mode="wait">
          
          {/* OVERVIEW TAB */}
          {activeTab === 'overview' && stats && (
            <motion.div
              key="overview"
              variants={contentVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              <StatCard 
                title="Total Users" 
                count={stats.totalUsers} 
                icon={<Users size={24} className="text-blue-400" />}
              />
              <StatCard 
                title="Total Mentors" 
                count={stats.totalMentors} 
                icon={<GraduationCap size={24} className="text-purple-400" />}
              />
              <StatCard
                title="Approved Mentors"
                count={stats.totalApprovedMentors}
                icon={<CheckCircle size={24} className="text-green-400" />}
              />
              <StatCard
                title="Total Earnings"
                count={`LKR ${stats.totalEarnings}`}
                icon={<DollarSign size={24} className="text-yellow-400" />}
              />
            </motion.div>
          )}

          {/* MENTORS TAB */}
          {activeTab === 'mentors' && (
            <motion.div
              key="mentors"
              variants={contentVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="bg-dark-800 rounded-2xl border border-dark-700 overflow-hidden shadow-xl"
            >
              <div className="p-6 border-b border-dark-700 flex justify-between items-center">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <GraduationCap className="text-primary-500" /> Mentor Management
                </h2>
              </div>
              
              {loading ? (
                <div className="p-10 flex justify-center"><Loader /></div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead className="bg-dark-900/50 text-slate-400 text-sm uppercase tracking-wider">
                      <tr>
                        <th className="p-4 pl-6">Name</th>
                        <th className="p-4">Email</th>
                        <th className="p-4">Status</th>
                        <th className="p-4 text-right pr-6">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-dark-700">
                      {mentors.map((m) => (
                        <tr key={m._id} className="hover:bg-dark-700/50 transition-colors">
                          <td className="p-4 pl-6 font-medium text-white">
                             {m.user?.name}
                          </td>
                          <td className="p-4 text-slate-400">{m.user?.email}</td>
                          <td className="p-4">
                            <span
                              className={`px-3 py-1 rounded-full text-xs font-semibold border ${
                                m.status === 'APPROVED'
                                  ? 'bg-green-500/10 text-green-400 border-green-500/20'
                                  : m.status === 'PENDING'
                                  ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'
                                  : 'bg-red-500/10 text-red-400 border-red-500/20'
                              }`}
                            >
                              {m.status}
                            </span>
                          </td>
                          <td className="p-4 text-right pr-6">
                            <div className="flex justify-end gap-2">
                              {m.status === 'PENDING' && (
                                <button
                                  onClick={() => handleApprove(m._id)}
                                  className="p-2 bg-green-500/10 text-green-400 rounded-lg hover:bg-green-500/20 transition tooltip-trigger"
                                  title="Approve"
                                >
                                  <CheckCircle size={18} />
                                </button>
                              )}
                              <button
                                onClick={() => handleDelete(m._id)}
                                className="p-2 bg-red-500/10 text-red-400 rounded-lg hover:bg-red-500/20 transition"
                                title="Block/Delete"
                              >
                                <XCircle size={18} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {mentors.length === 0 && (
                    <div className="text-center p-8 text-slate-500">No mentors found.</div>
                  )}
                </div>
              )}
            </motion.div>
          )}

          {/* USERS TAB */}
          {activeTab === 'users' && (
            <motion.div
              key="users"
              variants={contentVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="bg-dark-800 rounded-2xl border border-dark-700 overflow-hidden shadow-xl"
            >
              <div className="p-6 border-b border-dark-700">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <Users className="text-primary-500" /> Registered Users
                </h2>
              </div>
              {loading ? (
                <div className="p-10 flex justify-center"><Loader /></div>
              ) : (
                <ul className="divide-y divide-dark-700">
                  {users.map((u) => (
                    <li key={u._id} className="p-4 pl-6 hover:bg-dark-700/50 transition flex items-center justify-between group">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-dark-600 flex items-center justify-center text-slate-300 font-bold">
                          {u.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="text-white font-medium group-hover:text-primary-400 transition">{u.name}</p>
                          <p className="text-sm text-slate-500">{u.email}</p>
                        </div>
                      </div>
                      <span className="text-slate-500 text-xs uppercase tracking-wider bg-dark-900 px-2 py-1 rounded border border-dark-600">
                        {u.role}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </motion.div>
          )}

          {/* AI CHAT TAB */}
          {activeTab === 'aiChat' && (
            <motion.div
              key="aiChat"
              variants={contentVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
               <div className="flex items-center gap-2 mb-6">
                <MessageSquare className="text-primary-500" size={24} />
                <h2 className="text-xl font-bold text-white">AI Chat Monitoring</h2>
               </div>
              <AdminAiChat />
            </motion.div>
          )}

        </AnimatePresence>
      </main>
    </div>
  );
};

export default AdminDashboard;