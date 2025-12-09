import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../../services/authService';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';

const ResetPassword = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', otp: '', newPassword: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await authService.resetPassword(form);
      alert('Password changed! Please login.');
      navigate('/login');
    } catch (err) {
      alert('Failed to reset password');
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center">
      <div className="bg-dark-800 p-8 rounded-xl border border-dark-700 w-full max-w-sm">
        <h2 className="text-xl font-bold text-white mb-4">Set New Password</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
          <Input placeholder="OTP Code" value={form.otp} onChange={e => setForm({...form, otp: e.target.value})} />
          <Input type="password" placeholder="New Password" value={form.newPassword} onChange={e => setForm({...form, newPassword: e.target.value})} />
          <Button type="submit">Update Password</Button>
        </form>
      </div>
    </div>
  );
};
export default ResetPassword;