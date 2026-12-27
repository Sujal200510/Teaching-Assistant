import React, { useState, useRef, useEffect, useCallback } from "react";
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import {
  MessageSquare, Paperclip, Send, Copy, Volume2, X, Plus, 
  Image as ImageIcon, FileText, Check, Mic, FileDigit, BrainCircuit, NotebookPen, PanelLeftClose, PanelLeftOpen, Trash2
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function ChatbotPage({ onBackToHome, onOpenAccount }) {
  const { user, token, API_BASE_URL } = useAuth();

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [attachments, setAttachments] = useState([]);
  const [isListening, setIsListening] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [copiedId, setCopiedId] = useState(null);

  const [conversations, setConversations] = useState([]);
  const [currentConversationId, setCurrentConversationId] = useState(null);
  
  const chatEndRef = useRef(null);
  const fileInputRef = useRef(null);
  const recognitionRef = useRef(null);

  // Fetch recent conversations for logged-in user
  const fetchConversations = useCallback(async () => {
    if (!token) {
      setConversations([]);
      return;
    }
    try {
      const res = await fetch(`${API_BASE_URL}/conversations`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setConversations(data);
      }
    } catch (err) {
      console.error("Failed to load conversations:", err);
    }
  }, [token, API_BASE_URL]);

  useEffect(() => {
    fetchConversations();
  }, [fetchConversations]);

  // Load an existing conversation's history
  const handleSelectConversation = async (convId) => {
    if (!token) return;
    try {
      const res = await fetch(`${API_BASE_URL}/conversations/${convId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setCurrentConversationId(data.id);
        const mappedMessages = (data.messages || []).map((m) => ({
          id: m.id,
          sender: m.role === 'user' ? 'user' : 'ai',
          text: m.content,
          attachments: null
        }));
        setMessages(mappedMessages);
      }
    } catch (err) {
      console.error("Failed to load conversation detail:", err);
    }
  };

  const handleStartNewChat = () => {
    setMessages([]);
    setCurrentConversationId(null);
    setInput("");
    setAttachments([]);
  };

  const handleDeleteConversation = async (e, convId) => {
    e.stopPropagation();
    if (!token) return;
    if (!window.confirm("Delete this conversation?")) return;
    try {
      const res = await fetch(`${API_BASE_URL || ''}/conversations/${convId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        if (currentConversationId === convId) {
          handleStartNewChat();
        }
        fetchConversations();
      }
    } catch (err) {
      console.error("Failed to delete conversation:", err);
    }
  };

  useEffect(() => {
    if (typeof window !== "undefined" && ("SpeechRecognition" in window || "webkitSpeechRecognition" in window)) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;

      recognitionRef.current.onresult = (event) => {
        let currentTranscript = "";
        for (let i = event.resultIndex; i < event.results.length; i++) {
          currentTranscript += event.results[i][0].transcript;
        }
        setInput((prev) => prev.endsWith(" ") ? prev + currentTranscript : currentTranscript);
      };

      recognitionRef.current.onerror = (event) => {
        console.error("Speech recognition error", event.error);
        setIsListening(false);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }
  }, []);

  const toggleVoiceInput = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    } else {
      setInput("");
      recognitionRef.current?.start();
      setIsListening(true);
    }
  };

  const handleCopyText = (id, text) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSpeechSpeak = (text) => {
    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      window.speechSynthesis.speak(utterance);
    }
  };

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    const newAttachments = files.map((file) => {
      const isImage = file.type.startsWith("image/");
      return {
        id: Date.now() + Math.random(),
        file: file,
        name: file.name,
        type: isImage ? "image" : "document",
        url: isImage ? URL.createObjectURL(file) : null,
      };
    });
    setAttachments((prev) => [...prev, ...newAttachments]);
  };

  const removeAttachment = (id) => {
    setAttachments((prev) => prev.filter((att) => att.id !== id));
  };

  const handleSendMessage = async (textToSend) => {
    if (isTyping) return;
    let messageText = typeof textToSend === 'string' ? textToSend : input;
    
    if (!messageText.trim() && attachments.length === 0) return;
    
    if (!messageText.trim() && attachments.length > 0) {
      messageText = "Please analyze the attached files.";
    }

    const userMessage = {
      id: Date.now(),
      sender: "user",
      text: messageText,
      attachments: attachments.length > 0 ? attachments : null,
    };

    setMessages((prev) => [...prev, userMessage]);
    
    if (typeof textToSend !== 'string') {
        setInput("");
    }
    
    setAttachments([]);
    setIsTyping(true);

    try {
      const reqBody = {
        messages: [{
          role: "user",
          content: messageText,
          attachments: userMessage.attachments ? userMessage.attachments.map(a => ({ name: a.name, type: a.type })) : null
        }],
        conversation_id: currentConversationId
      };

      const headers = { "Content-Type": "application/json" };
      if (token) {
        headers["Authorization"] = `Bearer ${token}`;
      }

      const res = await fetch(`${API_BASE_URL || ''}/chat`, {
        method: "POST",
        headers,
        body: JSON.stringify(reqBody),
      });

      if (!res.ok) throw new Error("Network response was not ok");
      
      const data = await res.json();

      if (data.conversation_id && data.conversation_id !== currentConversationId) {
        setCurrentConversationId(data.conversation_id);
        fetchConversations();
      }

      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, sender: "ai", text: data.response || "No response received from assistant." },
      ]);
    } catch (error) {
      console.error("Chat error:", error);
      let fallbackText = "I encountered an error connecting to the server. Please verify the backend is running.";
      if (messageText.toLowerCase().includes("quiz")) {
        fallbackText = "Question 1: What is the primary difference between a process and a thread?\nA) Threads share memory address space\nB) Processes share memory space\nC) Threads have independent PID.\nWhats your answer?";
      } else if (messageText.toLowerCase().includes("mock")) {
         fallbackText = "Generating full-length 20-question practice test tailored to your target weak spots. Ready to begin?";
      }

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: "ai",
          text: fallbackText,
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const getGreetingName = () => {
    if (user?.full_name) {
      return user.full_name.split(' ')[0];
    }
    return "Scholar";
  };

  return (
    <div className="flex h-screen bg-[#FAF5EB] font-poppins text-[#263238] overflow-hidden">
      <div className="noise-overlay pointer-events-none z-0" />
      
      {/* Sidebar (Neo-Brutalist Style) */}
      <aside className={`${isSidebarOpen ? "w-[280px]" : "w-[80px]"} bg-[#437067] border-r-4 border-[#263238] hidden md:flex flex-col flex-shrink-0 z-20 transition-all duration-300 relative`}>
        <div className="noise-overlay pointer-events-none z-0" />
        
        {/* Toggle Button */}
        <button 
          onClick={() => setIsSidebarOpen(!isSidebarOpen)} 
          className="absolute -right-5 top-8 bg-[#FAF5EB] border-3 border-[#263238] rounded-full p-1.5 shadow-[2px_2px_0px_#263238] hover:translate-y-0.5 hover:shadow-[1px_1px_0px_#263238] z-30 transition-all cursor-pointer"
        >
          {isSidebarOpen ? <PanelLeftClose size={18} strokeWidth={3} /> : <PanelLeftOpen size={18} strokeWidth={3} />}
        </button>

        {/* Header Logo Box */}
        <div className={`p-4 border-b-4 border-[#263238] flex items-center ${isSidebarOpen ? "justify-start" : "justify-center"} h-[88px]`}>
          <button 
            onClick={onBackToHome}
            className={`bg-[#FAF5EB] border-3 border-[#263238] shadow-[4px_4px_0px_#263238] rounded-xl flex items-center justify-center gap-3 overflow-hidden transition-all cursor-pointer text-left ${isSidebarOpen ? "p-2 w-full" : "w-12 h-12 p-0"}`}
            title="Return to Home"
          >
             <img src="/assets/logo.png" alt="Sage Logo" className={`object-contain bg-[#437067] rounded-md border-2 border-[#263238] flex-shrink-0 ${isSidebarOpen ? "w-10 h-10 p-1" : "w-8 h-8 p-0.5"}`} />
             {isSidebarOpen && <h1 className="font-roadrage text-3xl tracking-widest text-[#437067]">SAGE</h1>}
          </button>
        </div>

        {/* New Chat Button */}
        <div className="p-4">
          <button 
            onClick={handleStartNewChat}
            className={`bg-[#F7695F] text-white font-black text-lg rounded-xl border-3 border-[#263238] shadow-[4px_4px_0px_#263238] hover:translate-y-1 hover:shadow-[2px_2px_0px_#263238] active:translate-y-2 active:shadow-none transition-all flex items-center justify-center gap-2 overflow-hidden cursor-pointer ${isSidebarOpen ? "w-full py-3" : "w-12 h-12 mx-auto"}`}
            title="New Chat"
          >
            <Plus size={24} strokeWidth={3} className="flex-shrink-0" />
            {isSidebarOpen && <span>New Chat</span>}
          </button>
        </div>

        {/* Recent Chats Box */}
        {isSidebarOpen ? (
          <div className="flex-1 px-4 pb-4 overflow-hidden flex flex-col">
            <div className="bg-[#FAF5EB] border-3 border-[#263238] rounded-xl flex-1 p-4 shadow-[4px_4px_0px_#263238] flex flex-col">
              <h3 className="font-poppins font-black text-sm uppercase mb-3 text-[#263238] flex items-center justify-between">
                <span>Recent</span>
                {conversations.length > 0 && (
                  <span className="text-xs bg-[#437067] text-white px-2 py-0.5 rounded-full">
                    {conversations.length}
                  </span>
                )}
              </h3>
              <div className="space-y-2 overflow-y-auto pr-1 flex-1">
                {conversations.length > 0 ? (
                  conversations.map((conv) => (
                    <div
                      key={conv.id}
                      onClick={() => handleSelectConversation(conv.id)}
                      className={`group w-full flex items-center justify-between px-3 py-2 text-sm font-bold border-2 border-[#263238] rounded-lg shadow-[2px_2px_0px_#263238] transition-all cursor-pointer ${
                        currentConversationId === conv.id
                          ? 'bg-[#E8B84A] shadow-[2px_2px_0px_#263238]'
                          : 'bg-white hover:bg-[#ecebd9]'
                      }`}
                    >
                      <span className="truncate pr-2" title={conv.title}>
                        {conv.title}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => handleDeleteConversation(e, conv.id)}
                        className="opacity-0 group-hover:opacity-100 hover:text-[#F7695F] transition-opacity p-1 cursor-pointer shrink-0"
                        title="Delete chat"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))
                ) : (
                  <div className="text-xs font-semibold text-gray-500 italic text-center py-6">
                    {user ? 'No saved chats yet. Start chatting with SAGE!' : 'Log in to save and review chat history.'}
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="flex-1" />
        )}

        {/* User Profile Box */}
        <div className="p-4 border-t-4 border-[#263238]">
          <button 
            onClick={onOpenAccount}
            className={`bg-[#B8A6D9] border-3 border-[#263238] shadow-[4px_4px_0px_#263238] rounded-2xl flex items-center gap-3 hover:translate-y-1 hover:shadow-[2px_2px_0px_#263238] transition-all text-left overflow-hidden p-0 cursor-pointer ${isSidebarOpen ? "w-full" : "w-12 h-12 mx-auto justify-center"}`}
            title="Account Settings"
          >
            <img src={user?.avatar_url || '/assets/a6.png'} alt="User" className={`rounded-2xl bg-[#FAF5EB] object-cover flex-shrink-0 ${isSidebarOpen ? "w-12 h-12 border-r-3 border-[#263238]" : "w-full h-full"}`} />
            {isSidebarOpen && (
              <div className="px-2 overflow-hidden">
                <span className="font-roadrage text-2xl tracking-wide text-[#263238] block truncate leading-tight">
                  {user?.full_name || 'Guest User'}
                </span>
                <span className="text-[10px] font-bold text-[#263238]/70 block truncate">
                  {user ? 'Settings & Preferences' : 'Click to Log In'}
                </span>
              </div>
            )}
          </button>
        </div>
      </aside>

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col relative h-full w-full">
        
        {/* Header */}
        <header className="flex items-center justify-between p-4 border-b-4 border-[#263238] bg-[#437067] z-10 sticky top-0">
          <div className="flex items-center gap-2">
            <button onClick={onBackToHome} className="flex items-center gap-2 text-decoration-none">
              <img src="/assets/logo.png" alt="Logo" className="w-8 h-8 object-contain bg-[#FAF5EB] border-2 border-[#263238] rounded p-0.5" />
              <h1 className="font-roadrage text-2xl text-[#FAF5EB]">SAGE</h1>
            </button>
          </div>
          <div className="flex items-center gap-3">
            <button 
              onClick={onBackToHome} 
              className="bg-[#FAF5EB] text-[#263238] border-2 border-[#263238] shadow-[2px_2px_0px_#263238] px-3 py-1 rounded-xl text-xs font-black hover:translate-y-0.5 hover:shadow-[1px_1px_0px_#263238] transition-all cursor-pointer"
            >
              ← Back to Home
            </button>
            <button 
              onClick={onOpenAccount} 
              className="bg-[#B8A6D9] text-[#263238] border-2 border-[#263238] shadow-[2px_2px_0px_#263238] px-3 py-1 rounded-xl text-xs font-black hover:translate-y-0.5 hover:shadow-[1px_1px_0px_#263238] transition-all cursor-pointer flex items-center gap-1.5"
            >
              <span>⚙ Account</span>
            </button>
          </div>
        </header>

        {/* Chat Feed */}
        <div className="flex-1 overflow-y-auto px-4 md:px-12 pt-12 pb-32">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center max-w-2xl mx-auto">
              <img src="/assets/logo.png" alt="Sage" className="w-24 h-24 object-contain mb-4 filter drop-shadow-[4px_4px_0px_#263238]" />
              <h2 className="font-roadrage text-6xl md:text-7xl mb-2 text-[#263238]">
                Hello, {getGreetingName()}
              </h2>
              <p className="text-lg font-semibold mb-8 max-w-md">
                {user?.study_subject
                  ? `Your specialized academic partner. Ready to assist with your studies in ${user.study_subject}.`
                  : "Your specialized academic partner. Ask questions, generate practice tests, or summarize notes."}
              </p>
              
              <div className="flex flex-wrap justify-center gap-4 w-full">
                <button 
                  onClick={() => setInput("Summarize ")}
                  className="px-5 py-2.5 bg-[#F7695F] border-3 border-[#263238] rounded-xl shadow-[4px_4px_0px_#263238] hover:translate-y-1 hover:shadow-[2px_2px_0px_#263238] transition-all flex items-center gap-2 font-bold cursor-pointer"
                >
                  <FileText size={16} /> Summarize
                </button>
                <button 
                  onClick={() => setInput("Quiz me on ")}
                  className="px-5 py-2.5 bg-[#4D6482] text-white border-3 border-[#263238] rounded-xl shadow-[4px_4px_0px_#263238] hover:translate-y-1 hover:shadow-[2px_2px_0px_#263238] transition-all flex items-center gap-2 font-bold cursor-pointer"
                >
                  <BrainCircuit size={16} /> Quiz Me
                </button>
                <button 
                  onClick={() => setInput("Create a mock test on ")}
                  className="px-5 py-2.5 bg-[#A07049] text-white border-3 border-[#263238] rounded-xl shadow-[4px_4px_0px_#263238] hover:translate-y-1 hover:shadow-[2px_2px_0px_#263238] transition-all flex items-center gap-2 font-bold cursor-pointer"
                >
                  <NotebookPen size={16} /> Mock Test
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-8 max-w-4xl mx-auto pb-4">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex w-full ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
                  
                  {msg.sender === "ai" ? (
                    <div className="flex gap-4 w-full max-w-[85%]">
                      <div className="w-10 h-10 rounded-full bg-[#FAF5EB] border-2 border-[#263238] shadow-[2px_2px_0px_#263238] flex-shrink-0 flex items-center justify-center mt-1">
                        <img src="/assets/logo.png" alt="Sage" className="w-6 h-6 object-contain" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="bg-white border-3 border-[#263238] shadow-[4px_4px_0px_#263238] rounded-2xl rounded-tl-none px-5 py-4">
                          <div className="prose prose-sm md:prose-base prose-slate max-w-none break-words font-semibold">
                            <ReactMarkdown remarkPlugins={[remarkGfm]}>
                              {msg.text || ''}
                            </ReactMarkdown>
                          </div>
                          
                          <div className="flex items-center gap-2 mt-4 pt-3 border-t-2 border-[#263238]/10 text-gray-700">
                            <button onClick={() => handleCopyText(msg.id, msg.text)} className="p-1.5 hover:bg-[#E8B84A] border-2 border-transparent hover:border-[#263238] rounded-lg transition-colors flex items-center gap-1.5 font-bold text-xs cursor-pointer" title="Copy response">
                              {copiedId === msg.id ? <Check size={16} className="text-green-600" /> : <Copy size={16} />}
                              {copiedId === msg.id ? "Copied!" : "Copy"}
                            </button>
                            <button onClick={() => handleSpeechSpeak(msg.text)} className="p-1.5 hover:bg-[#B8A6D9] border-2 border-transparent hover:border-[#263238] rounded-lg transition-colors flex items-center gap-1.5 font-bold text-xs cursor-pointer" title="Read aloud">
                              <Volume2 size={16} /> Read Aloud
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-end max-w-[85%] md:max-w-[75%]">
                      <div className="bg-[#E8B84A] border-3 border-[#263238] shadow-[4px_4px_0px_#263238] text-[#263238] rounded-2xl rounded-tr-none px-5 py-4">
                        {msg.attachments && msg.attachments.length > 0 && (
                          <div className="flex flex-wrap gap-2 mb-3">
                            {msg.attachments.map((att, i) => (
                              <div key={i} className="flex items-center gap-2 bg-white/50 rounded-xl p-1.5 border-2 border-[#263238]">
                                {att.type === "image" && att.url ? (
                                  <img src={att.url} alt={att.name} className="w-14 h-14 object-cover rounded-lg border border-[#263238]" />
                                ) : (
                                  <div className="w-14 h-14 bg-white rounded-lg border border-[#263238] flex flex-col items-center justify-center">
                                    <FileText size={20} />
                                  </div>
                                )}
                                <span className="text-xs font-black text-[#263238] max-w-[120px] truncate pr-2">{att.name}</span>
                              </div>
                            ))}
                          </div>
                        )}
                        <p className="whitespace-pre-wrap text-base font-bold leading-relaxed">{msg.text}</p>
                      </div>
                    </div>
                  )}

                </div>
              ))}

              {isTyping && (
                <div className="flex gap-4 w-full">
                  <div className="w-10 h-10 rounded-full bg-[#FAF5EB] border-2 border-[#263238] shadow-[2px_2px_0px_#263238] flex-shrink-0 flex items-center justify-center mt-1">
                    <img src="/assets/logo.png" alt="Sage" className="w-6 h-6 object-contain" />
                  </div>
                  <div className="bg-white border-3 border-[#263238] shadow-[4px_4px_0px_#263238] rounded-2xl rounded-tl-none px-5 py-4 flex items-center gap-1.5 h-12">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#437067] animate-bounce" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#437067] animate-bounce" style={{ animationDelay: "0.15s" }} />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#437067] animate-bounce" style={{ animationDelay: "0.3s" }} />
                  </div>
                </div>
              )}

              <div ref={chatEndRef} />
            </div>
          )}
        </div>

        {/* Floating Input Area (Neo-Brutalist) */}
        <div className="absolute bottom-6 left-0 right-0 px-4 md:px-8 z-20 pointer-events-none">
          <div className="max-w-4xl mx-auto relative pointer-events-auto">
            
            {/* Attachment Preview Box */}
            {attachments.length > 0 && (
              <div className="absolute bottom-full left-0 mb-4 flex flex-wrap gap-2 w-full">
                <div className="bg-[#FAF5EB] border-3 border-[#263238] shadow-[4px_4px_0px_#263238] rounded-xl p-2 flex gap-2">
                  {attachments.map((att) => (
                    <div key={att.id} className="flex items-center gap-2 bg-[#ecebd9] border-2 border-[#263238] px-3 py-1.5 rounded-lg group relative pr-8">
                      {att.type === "image" ? <ImageIcon size={16} className="text-blue-600" /> : <FileText size={16} className="text-orange-600" />}
                      <span className="text-xs font-bold text-[#263238] truncate max-w-[120px]">{att.name}</span>
                      <button
                        onClick={() => removeAttachment(att.id)}
                        className="absolute right-1.5 top-1/2 -translate-y-1/2 text-[#F7695F] hover:scale-125 transition-transform cursor-pointer"
                      >
                        <X size={16} strokeWidth={3} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <input
              type="file"
              multiple
              ref={fileInputRef}
              onChange={handleFileChange}
              className="hidden"
              accept="image/*,.pdf,.doc,.docx,.txt"
            />

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-3 bg-[#FAF5EB] border-3 border-[#263238] shadow-[6px_6px_0px_#263238] rounded-3xl p-2"
            >
              {/* Left Slate Pill (Add File + Mic) */}
              <div className="flex items-center bg-[#4D6482] border-2 border-[#263238] rounded-[20px] px-2 py-1.5 text-white gap-2 shadow-[2px_2px_0px_#263238] shrink-0">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="p-1 hover:scale-110 active:scale-95 transition-transform cursor-pointer"
                  title="Attach file"
                >
                  <Plus size={22} strokeWidth={3} />
                </button>
                <div className="w-[2px] h-5 bg-white/30 rounded-full" />
                <button
                  type="button"
                  onClick={toggleVoiceInput}
                  className={`p-1 hover:scale-110 active:scale-95 transition-transform cursor-pointer ${
                    isListening ? "text-[#F7695F] animate-pulse" : "text-white"
                  }`}
                  title="Voice input"
                >
                  <Mic size={22} strokeWidth={2.5} />
                </button>
              </div>

              {/* Text Input */}
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={isListening ? "Listening to your speech..." : "Ask Sage anything..."}
                className="flex-1 bg-transparent border-none px-2 py-2 font-poppins font-bold text-[#263238] placeholder-gray-500 focus:outline-none text-base"
              />

              {/* Right Orange Send Button */}
              <button
                type="submit"
                disabled={isTyping || (!input.trim() && attachments.length === 0)}
                className="bg-[#F7695F] text-white border-2 border-[#263238] shadow-[2px_2px_0px_#263238] rounded-[20px] p-3 hover:bg-[#e2574d] hover:translate-y-0.5 hover:shadow-[1px_1px_0px_#263238] disabled:opacity-50 disabled:pointer-events-none transition-all flex items-center justify-center shrink-0 cursor-pointer"
              >
                <Send size={20} strokeWidth={2.5} className="translate-x-[1px] translate-y-[1px]" />
              </button>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
