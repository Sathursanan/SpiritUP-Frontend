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
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiUser, FiMail, FiLock, FiEye, FiEyeOff, FiUserPlus } from 'react-icons/fi';
import authService from '../../services/authService';
import Button from '../../components/common/Button';

const Register = () => {
  const navigate = useNavigate();
  
  // State management
  const [role, setRole] = useState('user');
  const [form, setForm] = useState({ 
    name: '', 
    email: '', 
    password: '',
    confirmPassword: '' 
  });
  
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  // Password visibility toggles
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Common styles to ensure consistency with Login page
  const inputStyles = "w-full bg-dark-900 border border-dark-600 text-white text-sm rounded-lg block p-3 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-200";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // 1. Validation: Check if passwords match
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    // 2. Validation: Length check
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setIsLoading(true);

    try {
      // Create payload (exclude confirmPassword)
      const payload = { 
        name: form.name, 
        email: form.email, 
        password: form.password 
      };

      if (role === 'user') {
        await authService.registerUser(payload);
      } else {
        await authService.registerMentor(payload);
      }

      // Success!
      // You can replace this with a toast notification if you have one
      alert('Registration successful! Please login.');
      navigate('/login');

    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-primary-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-dark-800 p-8 rounded-3xl border border-dark-700 w-full max-w-md shadow-2xl relative z-10"
      >
        {/* Header Icon */}
        <div className="text-center mb-6">
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="w-16 h-16 bg-dark-700/50 rounded-full flex items-center justify-center mx-auto mb-4 border border-dark-600 text-primary-500"
          >
            <FiUserPlus size={28} />
          </motion.div>
          <h2 className="text-3xl font-bold text-white">Create Account</h2>
          <p className="text-slate-400 mt-2 text-sm">Join as a Student or Mentor</p>
        </div>

        {/* Role Switcher */}
        <div className="flex bg-dark-900 rounded-xl p-1 mb-6 border border-dark-700">
          <button 
            type="button"
            onClick={() => setRole('user')} 
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${role === 'user' ? 'bg-primary-500 text-white shadow-md' : 'text-slate-400 hover:text-white'}`}
          >
            Student
          </button>
          <button 
            type="button"
            onClick={() => setRole('mentor')} 
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${role === 'mentor' ? 'bg-primary-500 text-white shadow-md' : 'text-slate-400 hover:text-white'}`}
          >
            Mentor
          </button>
        </div>

        {/* Error Message */}
        {error && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="bg-red-500/10 border border-red-500/50 text-red-500 text-sm p-3 rounded-lg mb-6 text-center"
          >
            {error}
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Full Name */}
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400 group-focus-within:text-primary-500 transition-colors">
              <FiUser size={20} />
            </div>
            <input 
              type="text" 
              placeholder="Full Name" 
              value={form.name} 
              onChange={e => setForm({...form, name: e.target.value})} 
              required 
              className={`${inputStyles} pl-10`}
            />
          </div>

          {/* Email */}
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400 group-focus-within:text-primary-500 transition-colors">
              <FiMail size={20} />
            </div>
            <input 
              type="email" 
              placeholder="Email Address" 
              value={form.email} 
              onChange={e => setForm({...form, email: e.target.value})} 
              required 
              className={`${inputStyles} pl-10`}
            />
          </div>

          {/* Password */}
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400 group-focus-within:text-primary-500 transition-colors">
              <FiLock size={20} />
            </div>
            <input 
              type={showPassword ? "text" : "password"} 
              placeholder="Password" 
              value={form.password} 
              onChange={e => setForm({...form, password: e.target.value})} 
              required 
              className={`${inputStyles} pl-10 pr-10`}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-white cursor-pointer transition-colors"
            >
              {showPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
            </button>
          </div>

          {/* Confirm Password */}
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400 group-focus-within:text-primary-500 transition-colors">
              <FiLock size={20} />
            </div>
            <input 
              type={showConfirmPassword ? "text" : "password"} 
              placeholder="Confirm Password" 
              value={form.confirmPassword} 
              onChange={e => setForm({...form, confirmPassword: e.target.value})} 
              required 
              className={`${inputStyles} pl-10 pr-10`}
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-white cursor-pointer transition-colors"
            >
              {showConfirmPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
            </button>
          </div>

          <Button 
            type="submit" 
            variant="primary" 
            disabled={isLoading}
            className="w-full py-3 mt-2 font-medium shadow-lg shadow-primary-500/20 hover:shadow-primary-500/40"
          >
            {isLoading ? "Creating Account..." : `Register as ${role === 'user' ? 'Student' : 'Mentor'}`}
          </Button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-slate-400 text-sm">
            Already have an account?{' '}
            <Link to="/login" className="text-primary-500 font-semibold hover:text-primary-400 hover:underline">
              Login
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Register;