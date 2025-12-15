// import { useEffect, useState } from 'react';
// import { useLocation, useNavigate } from 'react-router-dom';
// import bookingService from '../../services/bookingService';
// import { CheckCircle, XCircle } from 'lucide-react';
// import Button from '../../components/common/Button';

// const PaymentSuccess = () => {
//   const [status, setStatus] = useState('loading');
//   const location = useLocation();
//   const navigate = useNavigate();

//   useEffect(() => {
//     const confirm = async () => {
//       const sessionId = new URLSearchParams(location.search).get('session_id');
//       if (!sessionId) return setStatus('error');
//       try {
//         await bookingService.confirmBooking(sessionId);
//         setStatus('success');
//       } catch (err) {
//         setStatus('error');
//       }
//     };
//     confirm();
//   }, [location]);

//   return (
//     <div className="min-h-[80vh] flex items-center justify-center p-4">
//       <div className="bg-dark-800 p-8 rounded-2xl border border-dark-700 max-w-md w-full text-center shadow-xl">
//         {status === 'loading' && <p className="text-xl">Confirming Payment...</p>}
//         {status === 'success' && (
//           <div>
//             <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
//             <h2 className="text-2xl font-bold text-white mb-2">Payment Successful!</h2>
//             <Button onClick={() => navigate('/dashboard/user')}>Go to My Bookings</Button>
//           </div>
//         )}
//         {status === 'error' && (
//           <div>
//             <XCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
//             <h2 className="text-2xl font-bold text-white mb-2">Payment Failed</h2>
//             <Button onClick={() => navigate('/sessions')}>Try Again</Button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };
// export default PaymentSuccess;


// // src/pages/payments/PaymentSuccess.jsx  (or PaymentSuccessPage.jsx)
// import { useEffect, useState } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import bookingService from "../../services/bookingService.js";
// import { CheckCircle, XCircle } from "lucide-react";
// import Button from "../../components/common/Button.jsx";

// const PaymentSuccess = () => {
//   const [status, setStatus] = useState("loading");
//   const location = useLocation();
//   const navigate = useNavigate();

//   useEffect(() => {
//     const confirm = async () => {
//       const sessionId = new URLSearchParams(location.search).get("session_id");
//       if (!sessionId) {
//         console.error("❌ No session_id in URL");
//         setStatus("error");
//         return;
//       }

//       try {
//         await bookingService.confirmBooking(sessionId);
//         setStatus("success");
//       } catch (err) {
//         console.error("❌ Error confirming booking:", err.response || err);
//         setStatus("error");
//       }
//     };

//     confirm();
//   }, [location]);

//   return (
//     <div className="min-h-[80vh] flex items-center justify-center p-4">
//       <div className="bg-dark-800 p-8 rounded-2xl border border-dark-700 max-w-md w-full text-center shadow-xl">
//         {status === "loading" && (
//           <p className="text-xl text-white">Confirming Payment...</p>
//         )}

//         {status === "success" && (
//           <div>
//             <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
//             <h2 className="text-2xl font-bold text-white mb-2">
//               Payment Successful!
//             </h2>
//             <p className="mb-4 text-sm text-gray-300">
//               Your booking has been confirmed.
//             </p>
//             <Button onClick={() => navigate("/user/bookings")}>
//               Go to My Bookings
//             </Button>
//           </div>
//         )}

//         {status === "error" && (
//           <div>
//             <XCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
//             <h2 className="text-2xl font-bold text-white mb-2">
//               Payment Confirmation Failed
//             </h2>
//             <p className="mb-4 text-sm text-gray-300">
//               We could not confirm your booking. If the money was deducted,
//               please contact support with your payment details.
//             </p>
//             <Button onClick={() => navigate("/user/sessions")}>
//               Try Again
//             </Button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default PaymentSuccess;



// src/pages/payment/PaymentSuccess.jsx
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import bookingService from "../../services/bookingService";
import { CheckCircle, XCircle } from "lucide-react";
import Button from "../../components/common/Button";

const PaymentSuccess = () => {
  const [status, setStatus] = useState("loading"); // "loading" | "success" | "error"
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const confirmPayment = async () => {
      // Stripe sends ?session_id=cs_xxx in the URL
      const params = new URLSearchParams(location.search);
      const sessionId = params.get("session_id");

      if (!sessionId) {
        console.error("❌ No session_id in URL");
        setStatus("error");
        return;
      }

      try {
        // Call backend /bookings/confirm
        await bookingService.confirmBooking(sessionId);
        setStatus("success");

        // Optional: auto‑redirect to user dashboard after 2 seconds
        setTimeout(() => {
          navigate("/dashboard/user");
        }, 2000);
      } catch (err) {
        console.error("❌ Error confirming booking:", err?.response || err);
        setStatus("error");
      }
    };

    confirmPayment();
  }, [location.search, navigate]);

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4">
      <div className="bg-dark-800 p-8 rounded-2xl border border-dark-700 max-w-md w-full text-center shadow-xl">
        {status === "loading" && (
          <p className="text-xl text-white">Confirming Payment...</p>
        )}

        {status === "success" && (
          <div>
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white mb-2">
              Payment Successful!
            </h2>
            <p className="mb-4 text-sm text-gray-300">
              Your booking has been confirmed. You will be redirected to your
              dashboard shortly.
            </p>
            <Button onClick={() => navigate("/dashboard/user")}>
              Go to My Dashboard now
            </Button>
          </div>
        )}

        {status === "error" && (
          <div>
            <XCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white mb-2">
              Payment Confirmation Failed
            </h2>
            <p className="mb-4 text-sm text-gray-300">
              We could not confirm your booking. If the money was deducted,
              please contact support with your payment details.
            </p>
            <Button onClick={() => navigate("/sessions")}>
              Back to Sessions
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentSuccess;