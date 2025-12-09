import { motion } from 'framer-motion';

const ChatMessage = ({ message }) => {
  // Check if sender is user (handling both Backend 'USER' and UI 'user' formats)
  const isUser = message.sender === 'USER' || message.sender === 'user';
  
  // Handle content text
  const text = message.content || message.text || "";
  
  // Handle timestamp safely
  const timeString = new Date(message.createdAt || message.timestamp || Date.now())
    .toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4, type: "spring", stiffness: 100 }}
      className={`flex mb-4 ${isUser ? 'justify-end' : 'justify-start'}`}
    >
      <div className={`flex items-end gap-3 max-w-[85%] md:max-w-[70%] ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
        
        {/* Avatar */}
        <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-sm shadow-lg ${
          isUser 
            ? 'bg-gradient-to-br from-blue-500 to-cyan-400 text-white' 
            : 'bg-gradient-to-br from-gray-700 to-gray-600 text-cyan-400 border border-gray-600'
        }`}>
          {isUser ? '👤' : '⚡'}
        </div>

        {/* Message Bubble */}
        <div className={`px-5 py-3.5 rounded-2xl text-sm leading-relaxed shadow-md ${
          isUser
            ? 'bg-blue-600 text-white rounded-br-none'
            : 'bg-gray-800 text-gray-200 rounded-bl-none border border-gray-700'
        }`}>
          <p className="whitespace-pre-wrap">{text}</p>
          <p className={`text-[10px] mt-2 opacity-70 ${isUser ? 'text-blue-100' : 'text-gray-400'} text-right`}>
            {timeString}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default ChatMessage;