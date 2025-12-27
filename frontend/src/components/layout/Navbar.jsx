// import { Link, useNavigate } from "react-router-dom";
// import useAuth from "../../hooks/useAuth";

// const Navbar = () => {
//   const { user, logout } = useAuth();
//   const navigate = useNavigate();

//   return (
//     <nav className="bg-dark-800 border-b border-dark-700 py-4 px-6 flex justify-between items-center sticky top-0 z-50">
//       <Link to="/" className="text-2xl font-bold text-primary-500 tracking-wider">
//         SpiritUP
//       </Link>

//       <div className="flex items-center gap-6">
//         <Link to="/" className="hover:text-primary-500 transition">
//           Home
//         </Link>
//         <Link to="/ai-chat" className="hover:text-primary-500 transition">
//           AI Chat
//         </Link>
//         <Link to="/sessions" className="hover:text-primary-500 transition">
//           Sessions
//         </Link>

//         {user ? (
//           <div className="flex gap-4">
//             <button
//               onClick={() => navigate(`/dashboard/${user.role.toLowerCase()}`)}
//               className="text-white hover:text-primary-400"
//             >
//               Dashboard
//             </button>
//             <button
//               onClick={() => {
//                 logout();
//                 navigate("/login");
//               }}
//               className="text-red-400 hover:text-red-300"
//             >
//               Logout
//             </button>
//           </div>
//         ) : (
//           <Link
//             to="/login"
//             className="bg-primary-500 px-4 py-2 rounded hover:bg-primary-600 text-white"
//           >
//             Login
//           </Link>
//         )}
//       </div>
//     </nav>
//   );
// };

// export default Navbar;




import { Link, useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <nav className="bg-dark-800 border-b border-dark-700 py-4 px-6 flex justify-between items-center sticky top-0 z-50">
      <Link
        to="/"
        className="flex items-center gap-2 text-2xl font-bold text-primary-500 tracking-wider"
      >
        <img
          src="/src/assets/logo2.png"
          alt="SpiritUP logo"
          className="h-8 w-8 object-contain"
        />
        <span>SpiritUP</span>
      </Link>

      <div className="flex items-center gap-6">
        <Link to="/" className="hover:text-primary-500 transition">
          Home
        </Link>
        <Link to="/ai-chat" className="hover:text-primary-500 transition">
          AI Chat
        </Link>
        <Link to="/sessions" className="hover:text-primary-500 transition">
          Sessions
        </Link>

        {user ? (
          <div className="flex gap-4">
            <button
              onClick={() => navigate(`/dashboard/${user.role.toLowerCase()}`)}
              className="text-white hover:text-primary-400"
            >
              Dashboard
            </button>
            <button
              onClick={() => {
                logout();
                navigate("/login");
              }}
              className="text-red-400 hover:text-red-300"
            >
              Logout
            </button>
          </div>
        ) : (
          <Link
            to="/login"
            className="bg-primary-500 px-4 py-2 rounded hover:bg-primary-600 text-white"
          >
            Login
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
