// import { useState } from 'react';
// import { useNavigate, Link } from 'react-router-dom';
// import useAuth from '../../hooks/useAuth';
// import authService from '../../services/authService';
// import Input from '../../components/common/Input';
// import Button from '../../components/common/Button';

// const Login = () => {
//   const navigate = useNavigate();
//   const { login } = useAuth();
//   const [form, setForm] = useState({ email: '', password: '' });
//   const [error, setError] = useState('');

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const data = await authService.login(form);
//       login(data);
//       const role = data.user.role;
//       if (role === 'ADMIN') navigate('/dashboard/admin');
//       else if (role === 'MENTOR') navigate('/dashboard/mentor');
//       else navigate('/dashboard/user');
//     } catch (err) {
//       setError(err.response?.data?.message || 'Login failed');
//     }
//   };

//   return (
//     <div className="min-h-[80vh] flex items-center justify-center">
//       <div className="bg-dark-800 p-8 rounded-2xl border border-dark-700 w-full max-w-md shadow-xl">
//         <h2 className="text-2xl font-bold mb-6 text-center text-white">Welcome Back</h2>
//         {error && <p className="text-red-500 text-sm mb-4 text-center">{error}</p>}
//         <form onSubmit={handleSubmit} className="space-y-4">
//           <Input type="email" placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
//           <Input type="password" placeholder="Password" value={form.password} onChange={e => setForm({...form, password: e.target.value})} required />
//           <Button type="submit" variant="primary">Login</Button>
//         </form>
//         <div className="mt-4 text-center text-sm text-slate-400">
//            <Link to="/forgot-password" className="hover:text-primary-400 block mb-2">Forgot Password?</Link>
//            <p>Don't have an account? <Link to="/register" className="text-primary-500 hover:underline">Register</Link></p>
//         </div>
//       </div>
//     </div>
//   );
// };
// export default Login;

import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import authService from '../../services/authService';

// 1. Import Animations, Icons, and Toastify
import { motion } from 'framer-motion';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Basic Validation
    if (!form.email || !form.password) {
      return toast.warning('Please fill in all fields');
    }

    setIsLoading(true);

    try {
      const data = await authService.login(form);
      
      // Update Context
      login(data);
      
      toast.success('Login Successful!');

      // Role Based Navigation (Preserved your logic)
      const role = data.user.role;
      setTimeout(() => {
        if (role === 'ADMIN') navigate('/dashboard/admin');
        else if (role === 'MENTOR') navigate('/dashboard/mentor');
        else navigate('/dashboard/user');
      }, 1000); // Small delay for smooth transition

    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Invalid credentials';
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black p-4">
      {/* Toast Notification Container */}
      <ToastContainer position="top-right" theme="dark" />

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-gray-800/60 backdrop-blur-md p-8 rounded-2xl border border-gray-700 w-full max-w-md shadow-2xl"
      >
        <h2 className="text-3xl font-bold mb-2 text-center text-white">Welcome Back</h2>
        <p className="text-gray-400 text-center mb-8 text-sm">Please sign in to continue</p>

        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Email Field */}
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

          {/* Password Field */}
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FiLock className="text-gray-500 group-focus-within:text-blue-500 transition-colors" />
            </div>
            <input 
              name="password"
              type={showPassword ? "text" : "password"} 
              placeholder="Password" 
              value={form.password} 
              onChange={handleChange} 
              className="w-full pl-10 pr-12 py-3 bg-gray-900/50 border border-gray-700 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-white placeholder-gray-500 transition-all"
              required 
            />
            {/* Toggle Visibility Icon */}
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
            {isLoading ? 'Signing In...' : 'Login'}
          </motion.button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-400 space-y-2">
           <Link to="/forgot-password" className="hover:text-blue-400 transition-colors block">
             Forgot Password?
           </Link>
           <p>
             Don't have an account?{' '}
             <Link to="/register" className="text-blue-500 hover:text-blue-400 font-semibold hover:underline transition-colors">
               Register
             </Link>
           </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;