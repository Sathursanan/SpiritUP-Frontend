// import { useNavigate } from "react-router-dom";
// import { Bot, User, Briefcase } from "lucide-react";

// const Home = () => {
//   const navigate = useNavigate();

//   return (
//     <div className="flex flex-col items-center justify-center min-h-[85vh] text-center px-4">
//       <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-6">
//        Welcome to the SpiritUP
//       </h1>

//       <p className="text-xl text-slate-400 mb-12 max-w-2xl">
//         Connect with expert mentors, manage your sessions, or chat with our AI assistant to unlock
//         your potential.
//       </p>

//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl">
//         <div
//           onClick={() => navigate("/register")}
//           className="bg-dark-800 p-8 rounded-xl border border-dark-700 hover:border-primary-500 cursor-pointer transition group"
//         >
//           <User className="w-12 h-12 text-primary-500 mb-4 mx-auto group-hover:scale-110 transition" />
//           <h3 className="text-xl font-semibold mb-2">Join as Student</h3>
//           <p className="text-slate-400">Find mentors and book sessions.</p>
//         </div>

//         <div
//           onClick={() => navigate("/register")}
//           className="bg-dark-800 p-8 rounded-xl border border-dark-700 hover:border-purple-500 cursor-pointer transition group"
//         >
//           <Briefcase className="w-12 h-12 text-purple-500 mb-4 mx-auto group-hover:scale-110 transition" />
//           <h3 className="text-xl font-semibold mb-2">Become a Mentor</h3>
//           <p className="text-slate-400">Share knowledge and earn.</p>
//         </div>

//         <div
//           onClick={() => navigate("/ai-chat")}
//           className="bg-dark-800 p-8 rounded-xl border border-dark-700 hover:border-green-500 cursor-pointer transition group"
//         >
//           <Bot className="w-12 h-12 text-green-500 mb-4 mx-auto group-hover:scale-110 transition" />
//           <h3 className="text-xl font-semibold mb-2">AI Assistant</h3>
//           <p className="text-slate-400">Chat with AI for instant help.</p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Home;




import { useNavigate } from "react-router-dom";
import { Bot, User, Briefcase, Sparkles, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const Home = () => {
  const navigate = useNavigate();

  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2, // Delay between each item loading
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.6, ease: "easeOut" } 
    },
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-gray-900 text-white selection:bg-blue-500 selection:text-white">
      
      {/* --- Background Decorative Blobs --- */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-600/20 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2 animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-600/20 rounded-full blur-[100px] translate-x-1/2 translate-y-1/2 animate-pulse delay-1000"></div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 container mx-auto px-4 text-center"
      >
        
        {/* --- Hero Section --- */}
        <motion.div variants={itemVariants} className="mb-2 flex justify-center">
          <span className="bg-gray-800/80 border border-gray-700 rounded-full px-4 py-1 text-xs font-medium text-blue-400 flex items-center gap-2 backdrop-blur-sm">
            <Sparkles size={14} /> 
            Empowering Bussiness with AI
          </span>
        </motion.div>

        <motion.h1 
          variants={itemVariants} 
          className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight"
        >
          Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500">SpiritUP</span>
        </motion.h1>

        <motion.p 
          variants={itemVariants} 
          className="text-lg md:text-xl text-gray-400 mb-16 max-w-2xl mx-auto leading-relaxed"
        >
          Unlock your potential by connecting with expert mentors, managing your growth, 
          or chatting with our advanced AI assistant.
        </motion.p>

        {/* --- Cards Grid --- */}
        <motion.div 
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl mx-auto"
        >
          
          {/* 1. Student Card */}
          <motion.div
            variants={itemVariants}
            whileHover={{ y: -10, transition: { duration: 0.2 } }}
            onClick={() => navigate("/register")}
            className="group relative bg-gray-800/40 backdrop-blur-md p-8 rounded-2xl border border-gray-700/50 hover:border-blue-500/50 cursor-pointer transition-all duration-300 shadow-xl hover:shadow-blue-500/20"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-transparent opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity duration-300"></div>
            <div className="bg-gray-900/50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 border border-gray-700 group-hover:border-blue-500">
              <User className="w-8 h-8 text-blue-400 group-hover:text-blue-300" />
            </div>
            <h3 className="text-2xl font-bold mb-3 text-white">Join as User</h3>
            <p className="text-gray-400 text-sm mb-6">
              Find expert mentors, book sessions, and track your learning progress.
            </p>
            <div className="flex items-center justify-center text-blue-400 text-sm font-semibold gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
              Get Started <ArrowRight size={16} />
            </div>
          </motion.div>

          {/* 2. Mentor Card */}
          <motion.div
            variants={itemVariants}
            whileHover={{ y: -10, transition: { duration: 0.2 } }}
            onClick={() => navigate("/register")}
            className="group relative bg-gray-800/40 backdrop-blur-md p-8 rounded-2xl border border-gray-700/50 hover:border-purple-500/50 cursor-pointer transition-all duration-300 shadow-xl hover:shadow-purple-500/20"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 to-transparent opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity duration-300"></div>
            <div className="bg-gray-900/50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 border border-gray-700 group-hover:border-purple-500">
              <Briefcase className="w-8 h-8 text-purple-400 group-hover:text-purple-300" />
            </div>
            <h3 className="text-2xl font-bold mb-3 text-white">Become a Mentor</h3>
            <p className="text-gray-400 text-sm mb-6">
              Share your knowledge, guide students, and earn rewards for your expertise.
            </p>
            <div className="flex items-center justify-center text-purple-400 text-sm font-semibold gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
              Join Now <ArrowRight size={16} />
            </div>
          </motion.div>

          {/* 3. AI Assistant Card */}
          <motion.div
            variants={itemVariants}
            whileHover={{ y: -10, transition: { duration: 0.2 } }}
            onClick={() => navigate("/ai-chat")}
            className="group relative bg-gray-800/40 backdrop-blur-md p-8 rounded-2xl border border-gray-700/50 hover:border-emerald-500/50 cursor-pointer transition-all duration-300 shadow-xl hover:shadow-emerald-500/20"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-600/10 to-transparent opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity duration-300"></div>
            <div className="bg-gray-900/50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 border border-gray-700 group-hover:border-emerald-500">
              <Bot className="w-8 h-8 text-emerald-400 group-hover:text-emerald-300" />
            </div>
            <h3 className="text-2xl font-bold mb-3 text-white">AI Assistant</h3>
            <p className="text-gray-400 text-sm mb-6">
              Stuck on a problem? Chat with our AI for instant answers and guidance.
            </p>
            <div className="flex items-center justify-center text-emerald-400 text-sm font-semibold gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
              Chat Now <ArrowRight size={16} />
            </div>
          </motion.div>

        </motion.div>

        {/* --- Footer / Extra Links --- */}
        <motion.div variants={itemVariants} className="mt-16 text-slate-500 text-sm">
          Already have an account? <span onClick={() => navigate('/login')} className="text-blue-400 cursor-pointer hover:underline">Login here</span>
        </motion.div>

      </motion.div>
    </div>
  );
};

export default Home;