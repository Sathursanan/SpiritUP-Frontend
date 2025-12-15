// src/pages/admin/AdminAiChat.jsx
import { useEffect, useState, useRef } from 'react';
import aiService from '../../services/aiService';
import ChatMessage from '../../components/chat/ChatMessage';

const AdminAiChat = () => {
  const [sessions, setSessions] = useState([]);
  const [selectedSession, setSelectedSession] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loadingSessions, setLoadingSessions] = useState(false);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [error, setError] = useState('');

  const messagesEndRef = useRef(null);

  useEffect(() => {
    loadSessions();
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const loadSessions = async () => {
    try {
      setLoadingSessions(true);
      setError('');
      const data = await aiService.adminGetAllSessions();
      setSessions(data);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Failed to load sessions');
    } finally {
      setLoadingSessions(false);
    }
  };

  const handleSelectSession = async (session) => {
    setSelectedSession(session);
    setMessages([]);
    try {
      setLoadingMessages(true);
      setError('');
      const data = await aiService.adminGetSessionMessages(session._id);
      setMessages(data);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Failed to load messages');
    } finally {
      setLoadingMessages(false);
    }
  };

  return (
    <div className="bg-dark-800 rounded-xl border border-dark-700 overflow-hidden h-[70vh] flex">
      {/* Left side: sessions list */}
      <aside className="w-72 border-r border-dark-700 bg-dark-900 flex flex-col">
        <div className="p-4 border-b border-dark-700">
          <h2 className="text-lg font-bold text-white">AI Chat Sessions</h2>
          <p className="text-xs text-slate-400 mt-1">
            Monitor user AI conversations
          </p>
        </div>

        {loadingSessions && (
          <div className="p-4 text-slate-400 text-sm">Loading sessions...</div>
        )}

        {!loadingSessions && sessions.length === 0 && (
          <div className="p-4 text-slate-500 text-sm">No sessions yet.</div>
        )}

        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {sessions.map((s) => (
            <button
              key={s._id}
              onClick={() => handleSelectSession(s)}
              className={`w-full text-left px-4 py-2 rounded-lg text-sm transition ${
                selectedSession?._id === s._id
                  ? 'bg-primary-600 text-white'
                  : 'text-slate-300 hover:bg-dark-700'
              }`}
            >
              <div className="font-medium truncate">
                {s.title || 'AI Chat'}
              </div>
              <div className="text-xs text-slate-400 truncate">
                {s.user
                  ? `${s.user.name || 'Unknown'} (${s.user.email})`
                  : 'No user info'}
              </div>
              <div className="text-[10px] text-slate-500 mt-1">
                {new Date(s.updatedAt).toLocaleString()}
              </div>
            </button>
          ))}
        </div>
      </aside>

      {/* Right side: messages */}
      <main className="flex-1 flex flex-col">
        <div className="p-4 border-b border-dark-700 flex justify-between items-center">
          {selectedSession ? (
            <div>
              <h2 className="text-lg font-bold text-white">
                {selectedSession.title || 'AI Chat'}
              </h2>
              {selectedSession.user && (
                <p className="text-xs text-slate-400">
                  User: {selectedSession.user.name} ({selectedSession.user.email})
                </p>
              )}
            </div>
          ) : (
            <h2 className="text-lg font-bold text-slate-300">
              Select a session to view messages
            </h2>
          )}
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {error && (
            <p className="text-red-400 text-sm mb-2">
              {error}
            </p>
          )}

          {!selectedSession && (
            <p className="text-slate-500 text-sm">
              Choose a session from the left to inspect the conversation.
            </p>
          )}

          {selectedSession && loadingMessages && (
            <p className="text-slate-400 text-sm">Loading messages...</p>
          )}

          {selectedSession && !loadingMessages && messages.length === 0 && (
            <p className="text-slate-500 text-sm">
              No messages in this session.
            </p>
          )}

          {selectedSession && !loadingMessages && messages.length > 0 && (
            <div className="space-y-2">
              {messages.map((msg) => (
                <ChatMessage key={msg._id} message={msg} />
              ))}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* No input here – admin is just viewing, not chatting */}
      </main>
    </div>
  );
};

export default AdminAiChat;