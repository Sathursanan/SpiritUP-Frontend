import { useState } from 'react';
import authService from '../../services/authService';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await authService.forgotPassword(email);
      setMessage('OTP sent to your email.');
    } catch (err) {
      setMessage('Error sending OTP.');
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center">
      <div className="bg-dark-800 p-8 rounded-xl border border-dark-700 w-full max-w-sm">
        <h2 className="text-xl font-bold text-white mb-4">Reset Password</h2>
        {message && <p className="mb-4 text-green-400">{message}</p>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input type="email" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <Button type="submit">Send OTP</Button>
        </form>
      </div>
    </div>
  );
};
export default ForgotPassword;