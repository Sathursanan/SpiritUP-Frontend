const Footer = () => {
  return (
    <footer className="bg-dark-800 border-t border-dark-700 py-8 text-center text-slate-500 text-sm">
      <div className="max-w-7xl mx-auto px-4">
        <p>&copy; {new Date().getFullYear()} Grow Platform. All rights reserved.</p>
        <div className="mt-2 space-x-4">
          <a href="#" className="hover:text-primary-400 transition">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-primary-400 transition">
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
