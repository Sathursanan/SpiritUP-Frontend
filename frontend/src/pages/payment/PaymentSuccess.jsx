import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import bookingService from '../../services/bookingService';
import { CheckCircle, XCircle } from 'lucide-react';
import Button from '../../components/common/Button';

const PaymentSuccess = () => {
  const [status, setStatus] = useState('loading');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const confirm = async () => {
      const sessionId = new URLSearchParams(location.search).get('session_id');
      if (!sessionId) return setStatus('error');
      try {
        await bookingService.confirmBooking(sessionId);
        setStatus('success');
      } catch (err) {
        setStatus('error');
      }
    };
    confirm();
  }, [location]);

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4">
      <div className="bg-dark-800 p-8 rounded-2xl border border-dark-700 max-w-md w-full text-center shadow-xl">
        {status === 'loading' && <p className="text-xl">Confirming Payment...</p>}
        {status === 'success' && (
          <div>
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white mb-2">Payment Successful!</h2>
            <Button onClick={() => navigate('/dashboard/user')}>Go to My Bookings</Button>
          </div>
        )}
        {status === 'error' && (
          <div>
            <XCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white mb-2">Payment Failed</h2>
            <Button onClick={() => navigate('/sessions')}>Try Again</Button>
          </div>
        )}
      </div>
    </div>
  );
};
export default PaymentSuccess;