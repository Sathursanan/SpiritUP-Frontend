import { useNavigate } from "react-router-dom";
import { Bot, User, Briefcase } from "lucide-react";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-[85vh] text-center px-4">
      <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-6">
       Welcome to the SpiritUP
      </h1>

      <p className="text-xl text-slate-400 mb-12 max-w-2xl">
        Connect with expert mentors, manage your sessions, or chat with our AI assistant to unlock
        your potential.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl">
        <div
          onClick={() => navigate("/register")}
          className="bg-dark-800 p-8 rounded-xl border border-dark-700 hover:border-primary-500 cursor-pointer transition group"
        >
          <User className="w-12 h-12 text-primary-500 mb-4 mx-auto group-hover:scale-110 transition" />
          <h3 className="text-xl font-semibold mb-2">Join as Student</h3>
          <p className="text-slate-400">Find mentors and book sessions.</p>
        </div>

        <div
          onClick={() => navigate("/register")}
          className="bg-dark-800 p-8 rounded-xl border border-dark-700 hover:border-purple-500 cursor-pointer transition group"
        >
          <Briefcase className="w-12 h-12 text-purple-500 mb-4 mx-auto group-hover:scale-110 transition" />
          <h3 className="text-xl font-semibold mb-2">Become a Mentor</h3>
          <p className="text-slate-400">Share knowledge and earn.</p>
        </div>

        <div
          onClick={() => navigate("/ai-chat")}
          className="bg-dark-800 p-8 rounded-xl border border-dark-700 hover:border-green-500 cursor-pointer transition group"
        >
          <Bot className="w-12 h-12 text-green-500 mb-4 mx-auto group-hover:scale-110 transition" />
          <h3 className="text-xl font-semibold mb-2">AI Assistant</h3>
          <p className="text-slate-400">Chat with AI for instant help.</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
