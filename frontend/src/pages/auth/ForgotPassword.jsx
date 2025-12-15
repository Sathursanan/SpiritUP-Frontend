// import { useState } from 'react';
// import authService from '../../services/authService';
// import Input from '../../components/common/Input';
// import Button from '../../components/common/Button';

// const ForgotPassword = () => {
//   const [email, setEmail] = useState('');
//   const [message, setMessage] = useState('');

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       await authService.forgotPassword(email);
//       setMessage('OTP sent to your email.');
//     } catch (err) {
//       setMessage('Error sending OTP.');
//     }
//   };

//   return (
//     <div className="min-h-[70vh] flex items-center justify-center">
//       <div className="bg-dark-800 p-8 rounded-xl border border-dark-700 w-full max-w-sm">
//         <h2 className="text-xl font-bold text-white mb-4">Reset Password</h2>
//         {message && <p className="mb-4 text-green-400">{message}</p>}
//         <form onSubmit={handleSubmit} className="space-y-4">
//           <Input type="email" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} required />
//           <Button type="submit">Send OTP</Button>
//         </form>
//       </div>
//     </div>
//   );
// };
// export default ForgotPassword;






import { useState } from 'react';
import { Link } from 'react-router-dom';
import authService from '../../services/authService';

// 1. Import Animations, Icons, and Toastify
import { motion } from 'framer-motion';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { FiMail, FiArrowLeft } from 'react-icons/fi';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!email) {
      return toast.warning("Please enter your email address.");
    }

    setIsLoading(true);

    try {
      await authService.forgotPassword(email);
      toast.success('OTP has been sent to your email.');
      // Optional: clear field after success
      // setEmail(''); 
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Error sending OTP. Please try again.';
      toast.error(errorMsg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black p-4">
      {/* Toast Container */}
      <ToastContainer position="top-right" theme="dark" />

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-gray-800/60 backdrop-blur-md p-8 rounded-2xl border border-gray-700 w-full max-w-md shadow-2xl"
      >
        <h2 className="text-2xl font-bold text-white mb-2 text-center">Reset Password</h2>
        <p className="text-gray-400 text-center mb-8 text-sm">
          Enter your email and we'll send you an OTP to reset your password.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Email Input */}
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FiMail className="text-gray-500 group-focus-within:text-blue-500 transition-colors" />
            </div>
            <input 
              type="email" 
              placeholder="Enter your email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              className="w-full pl-10 pr-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-white placeholder-gray-500 transition-all"
              required 
            />
          </div>

          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit" 
            disabled={isLoading}
            className="w-full py-3 rounded-lg text-white font-bold transition-all shadow-lg bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400"
          >
            {isLoading ? 'Sending...' : 'Send OTP'}
          </motion.button>
        </form>

        {/* Back to Login Link */}
        <div className="mt-6 text-center">
          <Link 
            to="/login" 
            className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
          >
            <FiArrowLeft /> Back to Login
          </Link>
        </div>

      </motion.div>
    </div>
  );
};

export default ForgotPassword;