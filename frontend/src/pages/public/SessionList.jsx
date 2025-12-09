import { useState, useEffect } from 'react';
import userService from '../../services/userService';
import bookingService from '../../services/bookingService';
import Button from '../../components/common/Button';

const SessionList = () => {
  const [sessions, setSessions] = useState([]);

  useEffect(() => {
    userService.getAllSessions().then(setSessions).catch(console.error);
  }, []);

  const handleBook = async (sessionId) => {
    try {
      const { url } = await bookingService.createBooking(sessionId);
      window.location.href = url; // Redirect to Stripe
    } catch (err) {
      alert('Please login as User to book');
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold mb-8 text-center">Available Sessions</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {sessions.map(session => (
          <div key={session._id} className="bg-dark-800 rounded-xl border border-dark-700 p-6 flex flex-col hover:border-primary-500 transition duration-300">
            <h3 className="text-xl font-bold text-white mb-2">{session.title}</h3>
            <p className="text-slate-400 text-sm mb-4">by {session.mentor?.name}</p>
            <p className="text-slate-300 mb-4 flex-grow">{session.description}</p>
            <div className="mt-auto border-t border-dark-700 pt-4 flex justify-between items-center">
              <div>
                 <p className="text-sm text-slate-500">{new Date(session.startTime).toLocaleDateString()}</p>
                 <p className="text-lg font-bold text-primary-400">LKR {session.price}</p>
              </div>
              <Button onClick={() => handleBook(session._id)}>Book Now</Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default SessionList;