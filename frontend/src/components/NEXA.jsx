import { useState, useRef, useEffect } from "react";
import axios from "axios";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import {
  Send,
  X,
  Minus,
  Maximize2,
  Minimize2,
  Sparkles,
  Bot,
  User,
  Plus,
  PanelLeft,
  MessageSquare,
  Trash2,
  Search,
  Menu,
} from "lucide-react";

const API = import.meta.env.VITE_API_URL || "http://localhost:8000/api";

const GREETING = {
  role: "assistant",
  text: "Hey! I'm NEXA, your AI assistant. Ask me anything about this portfolio, projects, or development.",
};

export default function NEXA() {
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState([GREETING]);
  const [conversations, setConversations] = useState([]);
  const [conversationId, setConversationId] = useState(null);

  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);
  // Prevent background page scrolling while NEXA is open
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);
  // Load all saved conversations
  const loadConversations = async () => {
    try {
      const response = await axios.get(`${API}/conversations/`);

      setConversations(response.data);
      return response.data;
    } catch (error) {
      console.error("Conversation loading error:", error);
      return [];
    }
  };

  // Initialize chat when opened
  useEffect(() => {
    if (!isOpen) return;

    const initializeChat = async () => {
      const list = await loadConversations();

      if (list.length > 0) {
        await selectConversation(list[0].id);
      } else {
        setConversationId(null);
        setMessages([GREETING]);
      }
    };

    initializeChat();
  }, [isOpen]);

  // Open previous conversation
  const selectConversation = async (id) => {
    if (loading) return;

    try {
      const response = await axios.get(`${API}/conversations/${id}`);

      const data = response.data;

      setConversationId(data.id);

      setMessages(
        data.messages?.length
          ? data.messages.map((item) => ({
              role: item.role,
              text: item.content,
            }))
          : [GREETING],
      );

      setSidebarOpen(false);
    } catch (error) {
      console.error("Chat history error:", error);
    }
  };

  // Create new chat
  const createNewChat = async () => {
    if (loading) return;

    try {
      const response = await axios.post(`${API}/conversations/`, {});

      setConversationId(response.data.id);
      setMessages([GREETING]);
      setMessage("");
      setSidebarOpen(false);

      await loadConversations();
    } catch (error) {
      console.error("New chat error:", error);
      alert("Unable to create a new chat.");
    }
  };

  // Delete chat
  const deleteConversation = async (id) => {
    if (loading) return;

    if (!window.confirm("Delete this conversation?")) return;

    try {
      await axios.delete(`${API}/conversations/${id}`);

      const remaining = await loadConversations();

      if (conversationId === id) {
        if (remaining.length > 0) {
          await selectConversation(remaining[0].id);
        } else {
          setConversationId(null);
          setMessages([GREETING]);
        }
      }
    } catch (error) {
      console.error("Delete error:", error);
      alert("Unable to delete conversation.");
    }
  };

  // Send message
  const sendMessage = async (e) => {
    e.preventDefault();

    const text = message.trim();

    if (!text || loading) return;

    setMessages((prev) => [...prev, { role: "user", text }]);

    setMessage("");
    setLoading(true);

    try {
      let activeId = conversationId;

      if (!activeId) {
        const created = await axios.post(`${API}/conversations/`, {});

        activeId = created.data.id;
        setConversationId(activeId);
      }

      const response = await axios.post(`${API}/assistant/chat`, {
        message: text,
        conversation_id: activeId,
      });

      setConversationId(response.data.conversation_id);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: response.data.reply,
        },
      ]);

      await loadConversations();
    } catch (error) {
      console.error("NEXA API Error:", error);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "I'm having trouble connecting right now. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  // Markdown styling
  const markdownComponents = {
    h1: ({ children }) => (
      <h1 className="mb-3 mt-4 text-xl font-bold text-emerald-300">
        {children}
      </h1>
    ),
    h2: ({ children }) => (
      <h2 className="mb-2 mt-4 text-lg font-bold text-emerald-300">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="mb-2 mt-3 text-base font-bold text-emerald-300">
        {children}
      </h3>
    ),
    p: ({ children }) => (
      <p className="mb-3 leading-7 text-gray-200 last:mb-0">{children}</p>
    ),
    strong: ({ children }) => (
      <strong className="font-bold text-white">{children}</strong>
    ),
    em: ({ children }) => (
      <em className="italic text-emerald-200">{children}</em>
    ),
    ul: ({ children }) => (
      <ul className="mb-3 ml-5 list-disc space-y-1.5 text-gray-200">
        {children}
      </ul>
    ),
    ol: ({ children }) => (
      <ol className="mb-3 ml-5 list-decimal space-y-1.5 text-gray-200">
        {children}
      </ol>
    ),
    li: ({ children }) => <li className="pl-1 leading-6">{children}</li>,
    code: ({ children, className }) =>
      className ? (
        <code className="text-sm text-emerald-300">{children}</code>
      ) : (
        <code className="rounded bg-black/50 px-1.5 py-0.5 text-emerald-300">
          {children}
        </code>
      ),
    pre: ({ children }) => (
      <pre className="my-3 overflow-x-auto rounded-lg border border-emerald-400/20 bg-black p-3">
        {children}
      </pre>
    ),
    blockquote: ({ children }) => (
      <blockquote className="my-3 border-l-2 border-emerald-400 pl-3 text-gray-400">
        {children}
      </blockquote>
    ),
    a: ({ children, href }) => (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-emerald-400 underline hover:text-emerald-300"
      >
        {children}
      </a>
    ),
    table: ({ children }) => (
      <div className="my-3 overflow-x-auto">
        <table className="w-full border-collapse text-left text-xs">
          {children}
        </table>
      </div>
    ),
    th: ({ children }) => (
      <th className="border border-emerald-400/20 bg-black/40 p-2 text-emerald-300">
        {children}
      </th>
    ),
    td: ({ children }) => (
      <td className="border border-emerald-400/20 p-2 text-gray-200">
        {children}
      </td>
    ),
    hr: () => <hr className="my-4 border-emerald-400/20" />,
  };

  // Sidebar content
  const sidebar = (
    <aside className="flex h-full w-[245px] shrink-0 flex-col border-r border-emerald-400/10 bg-[#080f0b]">
      <div className="flex items-center justify-between px-4 py-4">
        <div className="flex items-center gap-2">
          <Sparkles className="text-emerald-400" size={21} />
          <span className="text-lg font-bold tracking-[3px] text-white">
            NEXA
          </span>
        </div>

        <button
          onClick={() => setSidebarOpen(false)}
          className="rounded-lg p-2 text-gray-500 hover:bg-white/5 hover:text-white"
          title="Close sidebar"
        >
          <PanelLeft size={19} />
        </button>
      </div>

      <div className="px-3">
        <button
          onClick={createNewChat}
          disabled={loading}
          className="flex w-full items-center gap-3 rounded-xl border border-emerald-400/20 bg-emerald-500/10 px-3 py-3 text-sm font-medium text-emerald-300 transition hover:bg-emerald-500/20 disabled:opacity-40"
        >
          <Plus size={18} />
          New Chat
        </button>
      </div>

      <div className="mt-6 flex-1 overflow-y-auto px-3">
        <div className="mb-3 flex items-center gap-2 px-2 text-xs font-semibold tracking-wider text-gray-500">
          <MessageSquare size={14} />
          CHAT HISTORY
        </div>

        {conversations.length === 0 ? (
          <p className="px-2 py-4 text-xs text-gray-600">
            No conversations yet.
          </p>
        ) : (
          <div className="space-y-1">
            {conversations.map((item) => (
              <div
                key={item.id}
                className={`group flex items-center gap-1 rounded-lg px-2 py-2 transition ${
                  conversationId === item.id
                    ? "bg-emerald-500/15 text-emerald-300"
                    : "text-gray-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                <button
                  onClick={() => selectConversation(item.id)}
                  className="flex min-w-0 flex-1 items-center gap-2 text-left"
                >
                  <MessageSquare size={15} className="shrink-0" />
                  <span className="truncate text-xs">{item.title}</span>
                </button>

                <button
                  onClick={() => deleteConversation(item.id)}
                  title="Delete conversation"
                  className="shrink-0 rounded p-1 text-gray-600 opacity-0 transition hover:text-red-400 group-hover:opacity-100"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="border-t border-emerald-400/10 p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500/15 text-sm font-bold text-emerald-300">
            K
          </div>
          <div>
            <p className="text-xs font-semibold text-white">
              Portfolio Assistant
            </p>
            <p className="text-[10px] text-emerald-400">Gemini Connected</p>
          </div>
        </div>
      </div>
    </aside>
  );

  return (
    <>
      {/* Floating NEXA Logo */}
      <button
        onClick={() => {
          setIsOpen(!isOpen);
          setIsExpanded(false);
        }}
        aria-label="Open NEXA AI assistant"
        className="fixed bottom-6 right-6 z-[9999] group"
      >
        <div className="relative flex h-[68px] w-[68px] items-center justify-center rounded-full border border-emerald-400/60 bg-[#020806] shadow-[0_0_20px_rgba(16,185,129,0.35)] transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_0_35px_rgba(16,185,129,0.7)]">
          <div className="absolute inset-[5px] rounded-full border border-emerald-400/30" />

          <svg viewBox="0 0 64 64" className="h-12 w-12">
            <defs>
              <linearGradient id="nexaGradient" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#d1fae5" />
                <stop offset="50%" stopColor="#10b981" />
                <stop offset="100%" stopColor="#047857" />
              </linearGradient>
            </defs>

            <path
              d="M15 47V17L49 47V17"
              fill="none"
              stroke="url(#nexaGradient)"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            <path
              d="M9 37C18 53 44 51 55 29"
              fill="none"
              stroke="#34d399"
              strokeWidth="1.8"
              strokeLinecap="round"
            />

            <path
              d="M48 25L55 29L51 36"
              fill="none"
              stroke="#34d399"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <span className="absolute -right-1 -top-1 h-3.5 w-3.5 rounded-full border-2 border-[#020806] bg-emerald-400 shadow-[0_0_10px_#10b981]" />
        </div>
      </button>

      {/* Main Window */}
      {isOpen && (
        <div
          className={`fixed z-[9998] flex overflow-hidden border border-emerald-400/20 bg-[#050b09] shadow-[0_0_50px_rgba(0,0,0,0.65),0_0_25px_rgba(16,185,129,0.12)] transition-all duration-300 ${
            isExpanded
              ? "inset-2 sm:inset-4 rounded-xl"
              : "bottom-24 right-4 sm:right-6 h-[min(600px,75vh)] w-[min(430px,calc(100vw-32px))] rounded-2xl"
          }`}
        >
          {/* Desktop sidebar */}
          {isExpanded && <div className="hidden sm:block">{sidebar}</div>}

          {/* Mobile / floating sidebar */}
          {sidebarOpen && !isExpanded && (
            <div className="absolute inset-y-0 left-0 z-20 shadow-2xl">
              {sidebar}
            </div>
          )}

          {/* Main chat */}
          <section className="flex min-w-0 flex-1 flex-col">
            {/* Header */}
            <header className="flex shrink-0 items-center justify-between border-b border-emerald-400/15 bg-[#09140f] px-3 py-3 sm:px-4">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSidebarOpen(!sidebarOpen)}
                  title="Chat History"
                  className="rounded-lg p-2 text-gray-400 transition hover:bg-white/5 hover:text-emerald-400"
                >
                  {sidebarOpen ? <X size={19} /> : <Menu size={19} />}
                </button>

                <div>
                  <h3 className="text-sm font-bold tracking-[2px] text-white">
                    NEXA
                  </h3>
                  <p className="text-[10px] text-emerald-400">AI Assistant</p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={createNewChat}
                  disabled={loading}
                  title="New Chat"
                  className="rounded-lg p-2 text-emerald-400 hover:bg-emerald-500/10 disabled:opacity-40"
                >
                  <Plus size={19} />
                </button>

                <button
                  onClick={() => {
                    setIsExpanded(!isExpanded);
                    setSidebarOpen(false);
                  }}
                  title={isExpanded ? "Restore" : "Fullscreen"}
                  className="rounded-lg p-2 text-gray-400 hover:bg-white/5 hover:text-emerald-400"
                >
                  {isExpanded ? (
                    <Minimize2 size={18} />
                  ) : (
                    <Maximize2 size={18} />
                  )}
                </button>

                <button
                  onClick={() => {
                    setIsOpen(false);
                    setIsExpanded(false);
                    setSidebarOpen(false);
                  }}
                  title="Close"
                  className="rounded-lg p-2 text-gray-400 hover:bg-white/5 hover:text-red-400"
                >
                  <X size={19} />
                </button>
              </div>
            </header>

            {/* Messages */}
            <div className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain p-4 sm:p-6">
              <p className="mb-5 text-center text-[10px] tracking-[2px] text-gray-600">
                NEXA AI • CONNECTED EXPERIENCE
              </p>

              <div className="mx-auto w-full max-w-3xl flex-1 space-y-5">
                {messages.map((msg, index) => (
                  <div
                    key={index}
                    className={`flex gap-2 ${
                      msg.role === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    {msg.role === "assistant" && (
                      <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-emerald-400/20 bg-emerald-500/10 text-emerald-400">
                        <Bot size={17} />
                      </div>
                    )}

                    <div
                      className={`max-w-[90%] rounded-2xl px-4 py-3 text-sm sm:max-w-[85%] ${
                        msg.role === "user"
                          ? "rounded-br-sm bg-emerald-500 text-black"
                          : "rounded-bl-sm border border-emerald-400/10 bg-[#101b15] text-gray-200"
                      }`}
                    >
                      {msg.role === "assistant" ? (
                        <ReactMarkdown
                          remarkPlugins={[remarkGfm]}
                          components={markdownComponents}
                        >
                          {msg.text}
                        </ReactMarkdown>
                      ) : (
                        <p className="whitespace-pre-wrap leading-6">
                          {msg.text}
                        </p>
                      )}
                    </div>

                    {msg.role === "user" && (
                      <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-white">
                        <User size={16} />
                      </div>
                    )}
                  </div>
                ))}

                {loading && (
                  <div className="flex items-center gap-2 text-sm text-emerald-400">
                    <Bot size={17} />
                    NEXA is thinking...
                    <span className="animate-pulse">● ● ●</span>
                  </div>
                )}

                <div ref={bottomRef} />
              </div>
            </div>

            {/* Input */}
            <form
              onSubmit={sendMessage}
              className="shrink-0 border-t border-emerald-400/15 bg-[#09140f] p-3 sm:p-4"
            >
              <div className="mx-auto flex max-w-3xl items-center gap-2 rounded-xl border border-emerald-400/20 bg-black px-3 py-2 focus-within:border-emerald-400/60">
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ask NEXA anything..."
                  maxLength={1000}
                  className="min-w-0 flex-1 bg-transparent py-2 text-sm text-white outline-none placeholder:text-gray-600"
                />

                <button
                  type="submit"
                  disabled={!message.trim() || loading}
                  className="rounded-lg bg-emerald-500 p-2.5 text-black transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-40"
                  aria-label="Send message"
                >
                  <Send size={17} />
                </button>
              </div>

              <p className="mt-2 text-center text-[10px] text-gray-600">
                Powered by NEXA Intelligence
              </p>
            </form>
          </section>
        </div>
      )}
    </>
  );
}
