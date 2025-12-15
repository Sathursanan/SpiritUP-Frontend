// import { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import authService from '../../services/authService';
// import Input from '../../components/common/Input';
// import Button from '../../components/common/Button';

// const ResetPassword = () => {
//   const navigate = useNavigate();
//   const [form, setForm] = useState({ email: '', otp: '', newPassword: '' });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       await authService.resetPassword(form);
//       alert('Password changed! Please login.');
//       navigate('/login');
//     } catch (err) {
//       alert('Failed to reset password');
//     }
//   };

//   return (
//     <div className="min-h-[70vh] flex items-center justify-center">
//       <div className="bg-dark-800 p-8 rounded-xl border border-dark-700 w-full max-w-sm">
//         <h2 className="text-xl font-bold text-white mb-4">Set New Password</h2>
//         <form onSubmit={handleSubmit} className="space-y-4">
//           <Input placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
//           <Input placeholder="OTP Code" value={form.otp} onChange={e => setForm({...form, otp: e.target.value})} />
//           <Input type="password" placeholder="New Password" value={form.newPassword} onChange={e => setForm({...form, newPassword: e.target.value})} />
//           <Button type="submit">Update Password</Button>
//         </form>
//       </div>
//     </div>
//   );
// };
// export default ResetPassword;



import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import authService from '../../services/authService';

// 1. Import Animations, Icons, and Toastify
import { motion } from 'framer-motion';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { FiMail, FiLock, FiKey, FiEye, FiEyeOff, FiArrowLeft } from 'react-icons/fi';

const ResetPassword = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', otp: '', newPassword: '' });
  
  // UI States
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic Validation
    if (!form.email || !form.otp || !form.newPassword) {
      return toast.warning('Please fill in all fields.');
    }

    setIsLoading(true);

    try {
      await authService.resetPassword(form);
      toast.success('Password updated successfully! Redirecting...');
      
      // Delay navigation to let user see success message
      setTimeout(() => {
        navigate('/login');
      }, 2000);

    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Failed to reset password. Check your OTP.';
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
        <h2 className="text-2xl font-bold text-white mb-2 text-center">Set New Password</h2>
        <p className="text-gray-400 text-center mb-6 text-sm">
          Enter your email, the OTP sent to you, and your new password.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          
          {/* Email Input */}
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FiMail className="text-gray-500 group-focus-within:text-blue-500 transition-colors" />
            </div>
            <input 
              name="email"
              type="email" 
              placeholder="Email Address" 
              value={form.email} 
              onChange={handleChange} 
              className="w-full pl-10 pr-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-white placeholder-gray-500 transition-all"
              required 
            />
          </div>

          {/* OTP Input */}
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FiKey className="text-gray-500 group-focus-within:text-blue-500 transition-colors" />
            </div>
            <input 
              name="otp"
              type="text" 
              placeholder="OTP Code" 
              value={form.otp} 
              onChange={handleChange} 
              className="w-full pl-10 pr-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-white placeholder-gray-500 transition-all tracking-widest"
              required 
            />
          </div>

          {/* New Password Input */}
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FiLock className="text-gray-500 group-focus-within:text-blue-500 transition-colors" />
            </div>
            <input 
              name="newPassword"
              type={showPassword ? "text" : "password"} 
              placeholder="New Password" 
              value={form.newPassword} 
              onChange={handleChange} 
              className="w-full pl-10 pr-12 py-3 bg-gray-900/50 border border-gray-700 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-white placeholder-gray-500 transition-all"
              required 
            />
             {/* Show/Hide Icon */}
             <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-white transition-colors focus:outline-none"
            >
              {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
            </button>
          </div>

          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit" 
            disabled={isLoading}
            className="w-full py-3 rounded-lg text-white font-bold transition-all shadow-lg bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 mt-2"
          >
            {isLoading ? 'Updating...' : 'Update Password'}
          </motion.button>
        </form>
        
        {/* Back Link */}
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

export default ResetPassword;