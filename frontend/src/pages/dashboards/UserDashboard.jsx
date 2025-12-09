import { useState, useEffect } from 'react';
import userService from '../../services/userService';

const UserDashboard = () => {
  const [bookings, setBookings] = useState([]);
  
  useEffect(() => {
    userService.getMyBookings().then(setBookings).catch(console.error);
  }, []);

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-8">My Bookings</h2>
      {bookings.length === 0 ? <p className="text-slate-400">No bookings yet.</p> : (
        <div className="grid gap-6">
          {bookings.map(b => (
            <div key={b._id} className="bg-dark-800 p-6 rounded-xl border border-dark-700 flex justify-between items-center">
              <div>
                <h3 className="text-xl font-bold text-white">{b.session?.title || 'Session Unavailable'}</h3>
                <p className="text-slate-400 mt-1">Mentor: {b.session?.mentor?.name}</p>
                <p className="text-slate-500 text-sm">{new Date(b.session?.startTime).toLocaleString()}</p>
              </div>
              <div className="text-right">
                 <span className={`px-3 py-1 rounded-full text-sm font-bold ${b.status === 'PAID' ? 'bg-green-900 text-green-400' : 'bg-yellow-900 text-yellow-400'}`}>
                   {b.status}
                 </span>
                 {b.status === 'PAID' && <button className="block mt-2 text-primary-400 hover:underline text-sm">Join Meeting</button>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
export default UserDashboard;