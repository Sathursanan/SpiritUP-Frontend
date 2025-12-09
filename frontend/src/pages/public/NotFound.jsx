import { Link } from 'react-router-dom';
import { AlertTriangle } from 'lucide-react';

const NotFound = () => (
  <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
    <AlertTriangle className="w-20 h-20 text-yellow-500 mb-4" />
    <h1 className="text-4xl font-bold text-white mb-2">404</h1>
    <p className="text-slate-400 mb-6">Page not found</p>
    <Link to="/" className="bg-primary-500 px-6 py-2 rounded-lg text-white hover:bg-primary-600 transition">
      Go Home
    </Link>
  </div>
);
export default NotFound;