// import { useState, useEffect } from 'react';
// import userService from '../../services/userService';

// const UserDashboard = () => {
//   const [bookings, setBookings] = useState([]);
  
//   useEffect(() => {
//     userService.getMyBookings().then(setBookings).catch(console.error);
//   }, []);

//   return (
//     <div className="p-8 max-w-6xl mx-auto">
//       <h2 className="text-3xl font-bold mb-8">My Bookings</h2>
//       {bookings.length === 0 ? <p className="text-slate-400">No bookings yet.</p> : (
//         <div className="grid gap-6">
//           {bookings.map(b => (
//             <div key={b._id} className="bg-dark-800 p-6 rounded-xl border border-dark-700 flex justify-between items-center">
//               <div>
//                 <h3 className="text-xl font-bold text-white">{b.session?.title || 'Session Unavailable'}</h3>
//                 <p className="text-slate-400 mt-1">Mentor: {b.session?.mentor?.name}</p>
//                 <p className="text-slate-500 text-sm">{new Date(b.session?.startTime).toLocaleString()}</p>
//               </div>
//               <div className="text-right">
//                  <span className={`px-3 py-1 rounded-full text-sm font-bold ${b.status === 'PAID' ? 'bg-green-900 text-green-400' : 'bg-yellow-900 text-yellow-400'}`}>
//                    {b.status}
//                  </span>
//                  {b.status === 'PAID' && <button className="block mt-2 text-primary-400 hover:underline text-sm">Join Meeting</button>}
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };
// export default UserDashboard;





// src/pages/user/UserDashboard.jsx
import { useState, useEffect } from "react";
import userService from "../../services/userService";

const UserDashboard = () => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    userService.getMyBookings().then(setBookings).catch(console.error);
  }, []);

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-8">My Bookings</h2>
      {bookings.length === 0 ? (
        <p className="text-slate-400">No bookings yet.</p>
      ) : (
        <div className="grid gap-6">
          {bookings.map((b) => (
            <div
              key={b._id}
              className="bg-dark-800 p-6 rounded-xl border border-dark-700 flex justify-between items-center"
            >
              <div>
                <h3 className="text-xl font-bold text-white">
                  {b.session?.title || "Session Unavailable"}
                </h3>
                <p className="text-slate-400 mt-1">
                  Mentor: {b.session?.mentor?.name}
                </p>
                <p className="text-slate-500 text-sm">
                  {b.session?.startTime
                    ? new Date(b.session.startTime).toLocaleString()
                    : "Time not available"}
                </p>
              </div>
              <div className="text-right">
                <span
                  className={`px-3 py-1 rounded-full text-sm font-bold ${
                    b.status === "PAID"
                      ? "bg-green-900 text-green-400"
                      : "bg-yellow-900 text-yellow-400"
                  }`}
                >
                  {b.status}
                </span>
                {b.status === "PAID" && (
                  <button className="block mt-2 text-primary-400 hover:underline text-sm">
                    Join Meeting
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default UserDashboard;







// // src/pages/user/UserDashboard.jsx
// import { useState, useEffect } from "react";
// import { motion } from "framer-motion";
// import { 
//   Calendar, 
//   Clock, 
//   User, 
//   Video, 
//   CheckCircle, 
//   AlertCircle,
//   ExternalLink 
// } from "lucide-react";
// import userService from "../../services/userService";
// import Loader from "../../components/common/Loader"; // Assuming you have this from the admin page

// const UserDashboard = () => {
//   const [bookings, setBookings] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchBookings = async () => {
//       try {
//         const data = await userService.getMyBookings();
//         setBookings(data);
//       } catch (error) {
//         console.error("Error fetching bookings:", error);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchBookings();
//   }, []);

//   // Animation Variants
//   const containerVariants = {
//     hidden: { opacity: 0 },
//     show: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.1
//       }
//     }
//   };

//   const itemVariants = {
//     hidden: { opacity: 0, y: 20 },
//     show: { opacity: 1, y: 0 }
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-dark-900">
//         <Loader />
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-dark-900 text-slate-200 p-8">
//       <div className="max-w-5xl mx-auto">
        
//         {/* Header */}
//         <motion.div 
//           initial={{ opacity: 0, x: -20 }}
//           animate={{ opacity: 1, x: 0 }}
//           className="flex items-center gap-3 mb-10"
//         >
//           <Calendar className="text-primary-500" size={32} />
//           <h2 className="text-3xl font-bold text-white">My Bookings</h2>
//         </motion.div>

//         {bookings.length === 0 ? (
//           <motion.div 
//             initial={{ opacity: 0, scale: 0.9 }}
//             animate={{ opacity: 1, scale: 1 }}
//             className="bg-dark-800 rounded-xl border border-dark-700 p-12 text-center"
//           >
//             <div className="bg-dark-700 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
//               <Calendar className="text-slate-500" size={32} />
//             </div>
//             <h3 className="text-xl font-semibold text-white mb-2">No bookings found</h3>
//             <p className="text-slate-400">You haven't booked any mentorship sessions yet.</p>
//           </motion.div>
//         ) : (
//           <motion.div 
//             variants={containerVariants}
//             initial="hidden"
//             animate="show"
//             className="grid gap-6"
//           >
//             {bookings.map((b) => (
//               <motion.div
//                 key={b._id}
//                 variants={itemVariants}
//                 whileHover={{ scale: 1.01, borderColor: "#6366f1" }} // Slight zoom and primary border color on hover
//                 className="bg-dark-800 p-6 rounded-xl border border-dark-700 shadow-lg transition-all duration-200 relative overflow-hidden group"
//               >
//                 {/* Decorative gradient blob on the right */}
//                 <div className="absolute top-0 right-0 w-32 h-32 bg-primary-500/5 blur-3xl rounded-full -mr-10 -mt-10 pointer-events-none"></div>

//                 <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative z-10">
                  
//                   {/* Left Side: Info */}
//                   <div className="space-y-3 flex-1">
//                     <h3 className="text-xl font-bold text-white flex items-center gap-2">
//                       {b.session?.title || "Session Unavailable"}
//                     </h3>
                    
//                     <div className="flex flex-wrap gap-4 text-slate-400 text-sm">
//                       <div className="flex items-center gap-1.5">
//                         <User size={16} className="text-primary-400" />
//                         <span className="text-slate-300">Mentor:</span>
//                         <span>{b.session?.mentor?.name}</span>
//                       </div>
                      
//                       <div className="flex items-center gap-1.5">
//                         <Clock size={16} className="text-primary-400" />
//                         <span className="text-slate-300">Time:</span>
//                         <span>
//                           {b.session?.startTime
//                             ? new Date(b.session.startTime).toLocaleString(undefined, {
//                                 dateStyle: 'medium',
//                                 timeStyle: 'short',
//                               })
//                             : "Time not available"}
//                         </span>
//                       </div>
//                     </div>
//                   </div>

//                   {/* Right Side: Status & Action */}
//                   <div className="flex flex-col items-end gap-3 min-w-[140px]">
//                     <div
//                       className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 border ${
//                         b.status === "PAID"
//                           ? "bg-green-500/10 text-green-400 border-green-500/20"
//                           : "bg-yellow-500/10 text-yellow-400 border-yellow-500/20"
//                       }`}
//                     >
//                       {b.status === "PAID" ? <CheckCircle size={14} /> : <AlertCircle size={14} />}
//                       {b.status}
//                     </div>

//                     {b.status === "PAID" && (
//                       <motion.button
//                         whileHover={{ scale: 1.05 }}
//                         whileTap={{ scale: 0.95 }}
//                         className="flex items-center gap-2 bg-primary-600 hover:bg-primary-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-lg shadow-primary-900/20"
//                         onClick={() => alert("Redirecting to meeting...")} // Replace with actual join logic
//                       >
//                         <Video size={16} />
//                         Join Meeting
//                       </motion.button>
//                     )}
//                   </div>
//                 </div>
//               </motion.div>
//             ))}
//           </motion.div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default UserDashboard;