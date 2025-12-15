// import { useState, useEffect } from 'react';
// import mentorService from '../../services/mentorService';
// import CreateSessionForm from '../../components/dashboard/CreateSessionForm';
// import MentorProfileForm from '../../components/dashboard/MentorProfileForm';

// const MentorDashboard = () => {
//   const [activeTab, setActiveTab] = useState('sessions');
//   const [sessions, setSessions] = useState([]);
//   const [bookings, setBookings] = useState([]);

//   useEffect(() => {
//     if (activeTab === 'sessions') loadSessions();
//     if (activeTab === 'bookings') loadBookings();
//   }, [activeTab]);

//   const loadSessions = () => mentorService.getMySessions().then(setSessions).catch(console.error);
//   const loadBookings = () => mentorService.getMyBookings().then(setBookings).catch(console.error);

//   const tabs = [
//     { id: 'sessions', label: 'My Sessions' },
//     { id: 'create', label: '+ Create Session' },
//     { id: 'bookings', label: 'My Bookings' },
//     { id: 'profile', label: 'Edit Profile' },
//   ];

//   return (
//     <div className="flex flex-col md:flex-row min-h-screen">
//       <aside className="w-full md:w-64 bg-dark-800 border-r border-dark-700 p-6">
//         <h3 className="text-xl font-bold text-white mb-8">Mentor Panel</h3>
//         <nav className="space-y-2">
//           {tabs.map(tab => (
//             <button
//               key={tab.id}
//               onClick={() => setActiveTab(tab.id)}
//               className={`w-full text-left px-4 py-3 rounded-lg transition ${activeTab === tab.id ? 'bg-primary-600 text-white' : 'text-slate-400 hover:bg-dark-700'}`}
//             >
//               {tab.label}
//             </button>
//           ))}
//         </nav>
//       </aside>

//       <main className="flex-1 p-8">
//         {activeTab === 'sessions' && (
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {sessions.map(s => (
//               <div key={s._id} className="bg-dark-800 p-6 rounded-xl border border-dark-700">
//                 <h4 className="font-bold text-lg mb-2">{s.title}</h4>
//                 <p className="text-slate-400 text-sm mb-4">{new Date(s.startTime).toLocaleString()}</p>
//                 <div className="flex justify-between items-center">
//                   <span className="text-primary-400 font-bold">LKR {s.price}</span>
//                   <span className="px-2 py-1 bg-dark-900 rounded text-xs text-slate-300">{s.status}</span>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}

//         {activeTab === 'create' && <CreateSessionForm onSuccess={() => setActiveTab('sessions')} />}
//         {activeTab === 'profile' && <MentorProfileForm />}
        
//         {activeTab === 'bookings' && (
//           <div className="bg-dark-800 rounded-xl border border-dark-700 overflow-hidden">
//             <table className="w-full text-left">
//               <thead className="bg-dark-900 text-slate-400">
//                 <tr><th className="p-4">User</th><th className="p-4">Session</th><th className="p-4">Status</th></tr>
//               </thead>
//               <tbody>
//                 {bookings.map(b => (
//                   <tr key={b._id} className="border-t border-dark-700">
//                     <td className="p-4">{b.user?.name}</td>
//                     <td className="p-4">{b.session?.title}</td>
//                     <td className="p-4"><span className="text-green-400">{b.status}</span></td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </main>
//     </div>
//   );
// };
// export default MentorDashboard;




// // src/pages/dashboards/MentorDashboard.jsx
// import { useState, useEffect } from "react";
// import mentorService from "../../services/mentorService";
// import CreateSessionForm from "../../components/dashboard/CreateSessionForm";
// import MentorProfileForm from "../../components/dashboard/MentorProfileForm";

// const MentorDashboard = () => {
//   const [activeTab, setActiveTab] = useState("sessions");
//   const [sessions, setSessions] = useState([]);
//   const [bookings, setBookings] = useState([]);

//   useEffect(() => {
//     if (activeTab === "sessions") loadSessions();
//     if (activeTab === "bookings") loadBookings();
//   }, [activeTab]);

//   const loadSessions = () =>
//     mentorService.getMySessions().then(setSessions).catch(console.error);

//   const loadBookings = () =>
//     mentorService.getMyBookings().then(setBookings).catch(console.error);

//   const handleDeleteSession = async (sessionId) => {
//     const confirmed = window.confirm(
//       "Are you sure you want to delete this session? This action cannot be undone."
//     );
//     if (!confirmed) return;
  
//     try {
//       await mentorService.deleteSession(sessionId);
//       setSessions((prev) => prev.filter((s) => s._id !== sessionId));
//     } catch (err) {
//       console.error("Failed to delete session:", err);
//       alert(
//         err?.response?.data?.message ||
//           "Failed to delete session. Please try again."
//       );
//     }
//   };

//   const tabs = [
//     { id: "sessions", label: "My Sessions" },
//     { id: "create", label: "+ Create Session" },
//     { id: "bookings", label: "My Bookings" },
//     { id: "profile", label: "Edit Profile" },
//   ];

//   return (
//     <div className="flex flex-col md:flex-row min-h-screen">
//       <aside className="w-full md:w-64 bg-dark-800 border-r border-dark-700 p-6">
//         <h3 className="text-xl font-bold text-white mb-8">Mentor Panel</h3>
//         <nav className="space-y-2">
//           {tabs.map((tab) => (
//             <button
//               key={tab.id}
//               onClick={() => setActiveTab(tab.id)}
//               className={`w-full text-left px-4 py-3 rounded-lg transition ${
//                 activeTab === tab.id
//                   ? "bg-primary-600 text-white"
//                   : "text-slate-400 hover:bg-dark-700"
//               }`}
//             >
//               {tab.label}
//             </button>
//           ))}
//         </nav>
//       </aside>

//       <main className="flex-1 p-8">
//         {/* SESSIONS TAB */}
//         {activeTab === "sessions" && (
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {sessions.map((s) => (
//               <div
//                 key={s._id}
//                 className="bg-dark-800 p-6 rounded-xl border border-dark-700"
//               >
//                 <h4 className="font-bold text-lg mb-2">{s.title}</h4>
//                 <p className="text-slate-400 text-sm mb-4">
//                   {new Date(s.startTime).toLocaleString()}
//                 </p>

//                 <div className="flex justify-between items-center mt-2">
//                   <div>
//                     <span className="block text-primary-400 font-bold">
//                       LKR {s.price}
//                     </span>
//                     <span className="inline-block mt-1 px-2 py-1 bg-dark-900 rounded text-xs text-slate-300">
//                       {s.status}
//                     </span>
//                   </div>

//                   {/* ✅ Delete button */}
//                   <button
//                     onClick={() => handleDeleteSession(s._id)}
//                     className="text-red-400 hover:text-red-300 text-sm font-semibold"
//                   >
//                     Delete
//                   </button>
//                 </div>
//               </div>
//             ))}

//             {sessions.length === 0 && (
//               <p className="text-slate-400 col-span-full">
//                 You haven&apos;t created any sessions yet.
//               </p>
//             )}
//           </div>
//         )}

//         {/* CREATE SESSION TAB */}
//         {activeTab === "create" && (
//           <CreateSessionForm onSuccess={() => setActiveTab("sessions")} />
//         )}

//         {/* PROFILE TAB */}
//         {activeTab === "profile" && <MentorProfileForm />}

//         {/* BOOKINGS TAB */}
//         {activeTab === "bookings" && (
//           <div className="bg-dark-800 rounded-xl border border-dark-700 overflow-hidden">
//             <table className="w-full text-left">
//               <thead className="bg-dark-900 text-slate-400">
//                 <tr>
//                   <th className="p-4">User</th>
//                   <th className="p-4">Session</th>
//                   <th className="p-4">Status</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {bookings.map((b) => (
//                   <tr key={b._id} className="border-t border-dark-700">
//                     <td className="p-4">{b.user?.name}</td>
//                     <td className="p-4">{b.session?.title}</td>
//                     <td className="p-4">
//                       <span className="text-green-400">{b.status}</span>
//                     </td>
//                   </tr>
//                 ))}
//                 {bookings.length === 0 && (
//                   <tr>
//                     <td
//                       colSpan={3}
//                       className="p-4 text-slate-400 text-center"
//                     >
//                       No bookings yet.
//                     </td>
//                   </tr>
//                 )}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </main>
//     </div>
//   );
// };

// export default MentorDashboard;






// src/pages/dashboards/MentorDashboard.jsx
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Icons
import { 
  LayoutGrid, 
  PlusCircle, 
  Users, 
  Settings, 
  Calendar, 
  Trash2, 
  Clock, 
  DollarSign,
  Briefcase 
} from "lucide-react";

import mentorService from "../../services/mentorService";
import CreateSessionForm from "../../components/dashboard/CreateSessionForm";
import MentorProfileForm from "../../components/dashboard/MentorProfileForm";
import Loader from "../../components/common/Loader";

const MentorDashboard = () => {
  const [activeTab, setActiveTab] = useState("sessions");
  const [sessions, setSessions] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);

  // Define Tabs with Icons
  const tabs = [
    { id: "sessions", label: "My Sessions", icon: LayoutGrid },
    { id: "create", label: "Create Session", icon: PlusCircle },
    { id: "bookings", label: "My Bookings", icon: Users },
    { id: "profile", label: "Edit Profile", icon: Settings },
  ];

  // Fetch Data based on active tab
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        if (activeTab === "sessions") {
          const data = await mentorService.getMySessions();
          setSessions(data);
        }
        if (activeTab === "bookings") {
          const data = await mentorService.getMyBookings();
          setBookings(data);
        }
      } catch (error) {
        toast.error("Failed to load data.");
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [activeTab]);

  const handleDeleteSession = async (sessionId) => {
    // Keep a native confirm for safety, but use Toast for result
    if (!window.confirm("Are you sure? This cannot be undone.")) return;
  
    try {
      await mentorService.deleteSession(sessionId);
      setSessions((prev) => prev.filter((s) => s._id !== sessionId));
      toast.success("Session deleted successfully");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to delete session");
    }
  };

  // Animation Variants
  const pageVariants = {
    initial: { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.3 } },
    exit: { opacity: 0, y: -10, transition: { duration: 0.2 } },
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-dark-900 text-slate-200">
      <ToastContainer theme="dark" position="top-right" />

      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-dark-800 border-r border-dark-700 p-6 flex flex-col">
        <div className="flex items-center gap-3 mb-10 text-primary-500">
          <Briefcase size={28} />
          <h3 className="text-xl font-bold text-white tracking-wide">Mentor Panel</h3>
        </div>

        <nav className="space-y-2 flex-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                activeTab === tab.id
                  ? "bg-primary-600 text-white shadow-lg shadow-primary-900/20"
                  : "text-slate-400 hover:bg-dark-700 hover:text-white"
              }`}
            >
              <tab.icon size={20} />
              <span className="font-medium">{tab.label}</span>
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <AnimatePresence mode="wait">
          
          {/* SESSIONS TAB */}
          {activeTab === "sessions" && (
            <motion.div
              key="sessions"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-white">Your Sessions</h2>
                <button 
                  onClick={() => setActiveTab('create')}
                  className="text-sm text-primary-400 hover:text-primary-300 hover:underline"
                >
                  + Add New
                </button>
              </div>

              {loading ? (
                <Loader />
              ) : sessions.length === 0 ? (
                <div className="text-center p-12 bg-dark-800 rounded-xl border border-dark-700">
                  <p className="text-slate-400">You haven't created any sessions yet.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {sessions.map((s) => (
                    <motion.div
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      key={s._id}
                      className="bg-dark-800 p-6 rounded-xl border border-dark-700 shadow-lg hover:border-dark-600 transition-colors group relative"
                    >
                      <div className="flex justify-between items-start mb-4">
                        <div className="bg-dark-700 p-2 rounded-lg text-primary-400">
                           <Calendar size={20} />
                        </div>
                        <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${
                            s.status === 'booked' ? 'bg-green-900 text-green-400' : 'bg-dark-900 text-slate-400'
                        }`}>
                          {s.status}
                        </span>
                      </div>

                      <h4 className="font-bold text-lg text-white mb-2 line-clamp-1" title={s.title}>{s.title}</h4>
                      
                      <div className="space-y-2 text-sm text-slate-400 mb-6">
                        <div className="flex items-center gap-2">
                          <Clock size={14} />
                          {new Date(s.startTime).toLocaleString(undefined, {
                            dateStyle: 'medium',
                            timeStyle: 'short'
                          })}
                        </div>
                        <div className="flex items-center gap-2">
                          <DollarSign size={14} />
                          <span className="text-white font-medium">LKR {s.price}</span>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-dark-700 flex justify-end">
                        <button
                          onClick={() => handleDeleteSession(s._id)}
                          className="flex items-center gap-2 text-red-400 hover:text-red-300 text-sm font-semibold transition-colors px-3 py-1.5 hover:bg-red-500/10 rounded-lg"
                        >
                          <Trash2 size={16} /> Delete
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {/* CREATE SESSION TAB */}
          {activeTab === "create" && (
            <motion.div
              key="create"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="max-w-2xl mx-auto"
            >
              <h2 className="text-2xl font-bold text-white mb-6">Create New Session</h2>
              <CreateSessionForm onSuccess={() => {
                toast.success("Session created!");
                setActiveTab("sessions");
              }} />
            </motion.div>
          )}

          {/* PROFILE TAB */}
          {activeTab === "profile" && (
            <motion.div
              key="profile"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="max-w-3xl mx-auto"
            >
              <h2 className="text-2xl font-bold text-white mb-6">Edit Profile</h2>
              <MentorProfileForm />
            </motion.div>
          )}

          {/* BOOKINGS TAB */}
          {activeTab === "bookings" && (
            <motion.div
              key="bookings"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              <h2 className="text-2xl font-bold text-white mb-6">My Bookings</h2>
              <div className="bg-dark-800 rounded-xl border border-dark-700 overflow-hidden shadow-xl">
                {loading ? (
                  <div className="p-8"><Loader /></div>
                ) : (
                  <table className="w-full text-left">
                    <thead className="bg-dark-900/50 text-slate-400 text-sm uppercase tracking-wider">
                      <tr>
                        <th className="p-5 pl-6">Student Name</th>
                        <th className="p-5">Session Title</th>
                        <th className="p-5">Date</th>
                        <th className="p-5">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-dark-700">
                      {bookings.map((b) => (
                        <tr key={b._id} className="hover:bg-dark-700/50 transition-colors">
                          <td className="p-5 pl-6 font-medium text-white flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-primary-600/20 text-primary-400 flex items-center justify-center text-xs font-bold">
                                {b.user?.name?.charAt(0) || 'U'}
                            </div>
                            {b.user?.name}
                          </td>
                          <td className="p-5 text-slate-300">{b.session?.title}</td>
                          <td className="p-5 text-slate-400 text-sm">
                             {b.session?.startTime ? new Date(b.session.startTime).toLocaleDateString() : 'N/A'}
                          </td>
                          <td className="p-5">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-900 text-green-400">
                              {b.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                      {bookings.length === 0 && (
                        <tr>
                          <td colSpan={4} className="p-8 text-center text-slate-500">
                            No bookings found.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                )}
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </main>
    </div>
  );
};

export default MentorDashboard;