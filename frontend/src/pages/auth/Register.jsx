// import { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import authService from '../../services/authService';
// import Input from '../../components/common/Input';
// import Button from '../../components/common/Button';

// const Register = () => {
//   const [role, setRole] = useState('user');
//   const [form, setForm] = useState({ name: '', email: '', password: '' });
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       if(role === 'user') await authService.registerUser(form);
//       else await authService.registerMentor(form);
//       alert('Registration successful. Please login.');
//       navigate('/login');
//     } catch (err) { alert('Registration failed'); }
//   };

//   return (
//     <div className="min-h-[80vh] flex items-center justify-center">
//       <div className="bg-dark-800 p-8 rounded-2xl border border-dark-700 w-full max-w-md shadow-xl">
//         <h2 className="text-2xl font-bold mb-6 text-center text-white">Create Account</h2>
//         <div className="flex bg-dark-900 rounded-lg p-1 mb-6">
//           <button onClick={() => setRole('user')} className={`flex-1 py-2 rounded-md text-sm font-medium transition ${role === 'user' ? 'bg-primary-500 text-white' : 'text-slate-400'}`}>Student</button>
//           <button onClick={() => setRole('mentor')} className={`flex-1 py-2 rounded-md text-sm font-medium transition ${role === 'mentor' ? 'bg-primary-500 text-white' : 'text-slate-400'}`}>Mentor</button>
//         </div>
//         <form onSubmit={handleSubmit} className="space-y-4">
//           <Input type="text" placeholder="Full Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
//           <Input type="email" placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
//           <Input type="password" placeholder="Password" value={form.password} onChange={e => setForm({...form, password: e.target.value})} required />
//           <Button type="submit">Register as {role === 'user' ? 'Student' : 'Mentor'}</Button>
//         </form>
//       </div>
//     </div>
//   );
// };
// export default Register;

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../../services/authService';
// Import Toastify
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
// Import Animation
import { motion } from 'framer-motion';
// Import Icons (Added FiEye and FiEyeOff)
import { FiUser, FiMail, FiLock, FiCheckCircle, FiEye, FiEyeOff } from 'react-icons/fi';
import { BiUserVoice } from 'react-icons/bi'; 

const Register = () => {
  const [role, setRole] = useState('user');
  const [form, setForm] = useState({ 
    name: '', 
    email: '', 
    password: '', 
    confirmPassword: '' 
  });
  
  // States for toggling password visibility
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!form.name || !form.email || !form.password || !form.confirmPassword) {
      return toast.warning('Please fill in all fields.');
    }

    if (form.password !== form.confirmPassword) {
      return toast.error('Passwords do not match!');
    }

    setIsLoading(true);

    try {
      const registerData = {
        name: form.name,
        email: form.email,
        password: form.password
      };

      if (role === 'user') {
        await authService.registerUser(registerData);
      } else {
        await authService.registerMentor(registerData);
      }

      toast.success('Registration successful! Redirecting to login...');
      setTimeout(() => navigate('/login'), 2000);

    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Registration failed. Try again.';
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black p-4">
      <ToastContainer position="top-right" theme="dark" />

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-gray-800/60 backdrop-blur-md p-8 rounded-2xl border border-gray-700 w-full max-w-md shadow-2xl"
      >
        <h2 className="text-3xl font-bold mb-2 text-center text-white">Join Us</h2>
        <p className="text-gray-400 text-center mb-6 text-sm">Create your account to get started</p>

        {/* Role Switcher */}
        <div className="flex bg-gray-900/80 rounded-xl p-1 mb-6 border border-gray-700">
          <button 
            type="button"
            onClick={() => setRole('user')} 
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition-all duration-300 ${
              role === 'user' 
                ? 'bg-blue-600 text-white shadow-lg' 
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <FiUser /> User
          </button>
          <button 
            type="button"
            onClick={() => setRole('mentor')} 
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition-all duration-300 ${
              role === 'mentor' 
                ? 'bg-purple-600 text-white shadow-lg' 
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <BiUserVoice className="text-lg"/> Mentor
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Full Name */}
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FiUser className="text-gray-500 group-focus-within:text-blue-500 transition-colors" />
            </div>
            <input 
              name="name"
              type="text" 
              placeholder="Full Name" 
              value={form.name} 
              onChange={handleChange} 
              className="w-full pl-10 pr-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-white placeholder-gray-500 transition-all"
              required 
            />
          </div>

          {/* Email */}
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

          {/* Password */}
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FiLock className="text-gray-500 group-focus-within:text-blue-500 transition-colors" />
            </div>
            <input 
              name="password"
              type={showPassword ? "text" : "password"} // Dynamic Type
              placeholder="Password" 
              value={form.password} 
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

          {/* Confirm Password */}
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FiCheckCircle className="text-gray-500 group-focus-within:text-blue-500 transition-colors" />
            </div>
            <input 
              name="confirmPassword"
              type={showConfirmPassword ? "text" : "password"} // Dynamic Type
              placeholder="Confirm Password" 
              value={form.confirmPassword} 
              onChange={handleChange} 
              className="w-full pl-10 pr-12 py-3 bg-gray-900/50 border border-gray-700 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-white placeholder-gray-500 transition-all"
              required 
            />
            {/* Show/Hide Icon */}
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-white transition-colors focus:outline-none"
            >
              {showConfirmPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
            </button>
          </div>

          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit" 
            disabled={isLoading}
            className={`w-full py-3 rounded-lg text-white font-bold transition-all shadow-lg mt-4 ${
              role === 'user' 
                ? 'bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400' 
                : 'bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-400'
            }`}
          >
            {isLoading ? 'Creating Account...' : `Register as ${role === 'user' ? 'User' : 'Mentor'}`}
          </motion.button>
        </form>

        <p className="mt-6 text-center text-gray-400 text-sm">
          Already have an account?{' '}
          <span 
            onClick={() => navigate('/login')} 
            className="text-blue-400 hover:text-blue-300 cursor-pointer hover:underline transition"
          >
            Login here
          </span>
        </p>
      </motion.div>
    </div>
  );
};

export default Register;