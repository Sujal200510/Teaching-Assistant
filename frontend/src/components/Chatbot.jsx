import React, { useState, useRef, useEffect } from "react";
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import {
  MessageSquare, Paperclip, Send, Copy, Volume2, 
  X, Plus, Image as ImageIcon, FileText, Check, Mic, 
  Maximize2
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Chatbot({ isOpen, onClose, onExpandToFullPage }) {
  const { token, API_BASE_URL } = useAuth();
  const [conversationId, setConversationId] = useState(null);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "ai",
      text: "Hello! I'm SAGE, your AI Study Companion. How can I help you today?",
      suggestions: [
        "Explain ",
        "Generate Quiz on ",
        "Summarize ",
      ],
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [attachments, setAttachments] = useState([]);
  const [isListening, setIsListening] = useState(false);
  const [copiedId, setCopiedId] = useState(null);

  const chatEndRef = useRef(null);
  const fileInputRef = useRef(null);
  const recognitionRef = useRef(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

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
        console.error("Speech error", event.error);
        setIsListening(false);
      };
      recognitionRef.current.onend = () => setIsListening(false);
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
        conversation_id: conversationId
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
      if (data.conversation_id) {
        setConversationId(data.conversation_id);
      }
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, sender: "ai", text: data.response || "No response received from assistant." },
      ]);
    } catch (error) {
      console.error("Chat error:", error);
      let fallbackText = "I encountered an error connecting to the server.";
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

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-6 right-6 w-full max-w-[420px] h-[650px] max-h-[85vh] bg-[#FAF5EB] border-4 border-[#263238] shadow-[8px_8px_0px_#263238] rounded-3xl z-50 flex flex-col overflow-hidden font-poppins text-[#263238]">
      
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-[#437067] border-b-4 border-[#263238]">
        <div className="flex items-center gap-3">
          <div className="bg-[#FAF5EB] border-2 border-[#263238] shadow-[2px_2px_0px_#263238] rounded-lg p-1.5 flex items-center justify-center">
            <img src="/assets/logo.png" alt="Sage" className="w-6 h-6 object-contain" />
          </div>
          <div>
            <h3 className="font-roadrage text-3xl tracking-widest text-[#FAF5EB] leading-none mt-1">SAGE</h3>
          </div>
        </div>
        <div className="flex items-center gap-2 text-[#FAF5EB]">
          <button 
            onClick={onExpandToFullPage} 
            className="p-1.5 bg-[#FAF5EB] text-[#263238] border-2 border-[#263238] rounded-lg shadow-[2px_2px_0px_#263238] hover:translate-y-0.5 hover:shadow-[1px_1px_0px_#263238] transition-all"
            title="Open in full page"
          >
            <Maximize2 size={16} strokeWidth={3} />
          </button>
          <button 
            onClick={onClose} 
            className="p-1.5 bg-[#F7695F] text-[#FAF5EB] border-2 border-[#263238] rounded-lg shadow-[2px_2px_0px_#263238] hover:translate-y-0.5 hover:shadow-[1px_1px_0px_#263238] transition-all"
            title="Close"
          >
            <X size={18} strokeWidth={3} />
          </button>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-4 bg-[#FAF5EB]">
        <div className="space-y-6">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex w-full ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
              
              {/* AI Message */}
              {msg.sender === "ai" && (
                <div className="flex gap-3 w-full max-w-[90%]">
                  <div className="w-8 h-8 rounded-full bg-[#FAF5EB] border-2 border-[#263238] shadow-[2px_2px_0px_#263238] flex-shrink-0 flex items-center justify-center mt-1">
                    <img src="/assets/logo.png" alt="Sage" className="w-5 h-5 object-contain" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="bg-white border-3 border-[#263238] shadow-[4px_4px_0px_#263238] rounded-2xl rounded-tl-none px-4 py-3">
                      <div className="prose prose-sm prose-slate max-w-none break-words font-semibold">
                        <ReactMarkdown remarkPlugins={[remarkGfm]}>
                          {msg.text || ''}
                        </ReactMarkdown>
                      </div>
                      
                      {/* Action Buttons & Suggestions */}
                      <div className="mt-3 pt-3 border-t-2 border-[#263238]/10 flex flex-col gap-2">
                        <div className="flex items-center gap-2 text-gray-700">
                          <button onClick={() => handleCopyText(msg.id, msg.text)} className="p-1 hover:bg-[#E8B84A] border-2 border-transparent hover:border-[#263238] rounded-lg transition-colors flex items-center gap-1 font-bold text-[11px]" title="Copy text">
                            {copiedId === msg.id ? <Check size={14} className="text-green-600" /> : <Copy size={14} />}
                            {copiedId === msg.id ? "Copied!" : "Copy"}
                          </button>
                          <button onClick={() => handleSpeechSpeak(msg.text)} className="p-1 hover:bg-[#B8A6D9] border-2 border-transparent hover:border-[#263238] rounded-lg transition-colors flex items-center gap-1 font-bold text-[11px]" title="Read aloud">
                            <Volume2 size={14} /> Read Aloud
                          </button>
                        </div>
                      </div>

                      {msg.suggestions && (
                        <div className="mt-3 flex flex-col gap-2">
                          {msg.suggestions.map((sug, i) => (
                            <button
                              key={i}
                              onClick={() => setInput(sug)}
                              className="text-xs font-bold text-[#263238] bg-[#FAF5EB] border-2 border-[#263238] shadow-[2px_2px_0px_#263238] px-3 py-2 rounded-xl transition-all hover:translate-y-0.5 hover:shadow-[1px_1px_0px_#263238] text-left"
                            >
                              {sug}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* User Message */}
              {msg.sender === "user" && (
                <div className="flex flex-col items-end max-w-[85%]">
                  <div className="bg-[#E8B84A] text-[#263238] border-3 border-[#263238] shadow-[4px_4px_0px_#263238] rounded-2xl rounded-tr-none px-4 py-3">
                    {msg.attachments && msg.attachments.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-2">
                        {msg.attachments.map((att, i) => (
                          <div key={i} className="flex items-center gap-1.5 bg-white/50 border-2 border-[#263238] rounded-xl p-1.5">
                            {att.type === "image" && att.url ? (
                              <img src={att.url} alt={att.name} className="w-10 h-10 object-cover rounded-md border border-[#263238]" />
                            ) : (
                              <div className="w-10 h-10 bg-white border border-[#263238] rounded-md flex items-center justify-center">
                                <FileText size={16} />
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                    <p className="whitespace-pre-wrap text-[14px] font-bold leading-relaxed">{msg.text}</p>
                  </div>
                </div>
              )}
            </div>
          ))}

          {isTyping && (
            <div className="flex gap-3 w-full">
              <div className="w-8 h-8 rounded-full bg-[#FAF5EB] border-2 border-[#263238] shadow-[2px_2px_0px_#263238] flex-shrink-0 flex items-center justify-center mt-1">
                <img src="/assets/logo.png" alt="Sage" className="w-5 h-5 object-contain" />
              </div>
              <div className="bg-white border-3 border-[#263238] shadow-[4px_4px_0px_#263238] rounded-2xl rounded-tl-none px-4 py-3 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#437067] animate-bounce" />
                <span className="w-2 h-2 rounded-full bg-[#437067] animate-bounce" style={{ animationDelay: "0.15s" }} />
                <span className="w-2 h-2 rounded-full bg-[#437067] animate-bounce" style={{ animationDelay: "0.3s" }} />
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>
      </div>

      {/* Input Box */}
      <div className="p-3 bg-[#FAF5EB] border-t-4 border-[#263238] relative">
        {attachments.length > 0 && (
          <div className="absolute bottom-full left-0 mb-3 px-3 flex flex-wrap gap-2 w-full">
            <div className="bg-[#FAF5EB] border-3 border-[#263238] shadow-[4px_4px_0px_#263238] rounded-xl p-2 flex gap-2">
              {attachments.map((att) => (
                <div key={att.id} className="flex items-center gap-2 bg-[#ecebd9] border-2 border-[#263238] px-2 py-1 rounded-lg relative pr-6">
                  {att.type === "image" ? <ImageIcon size={14} className="text-blue-600" /> : <FileText size={14} className="text-orange-600" />}
                  <span className="text-[10px] font-bold text-[#263238] truncate max-w-[80px]">{att.name}</span>
                  <button onClick={() => removeAttachment(att.id)} className="absolute right-1 text-[#F7695F] hover:scale-125 transition-transform">
                    <X size={14} strokeWidth={3} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        <input type="file" multiple ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="image/*,.pdf,.doc,.docx,.txt" />

        <form onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }} className="flex items-center gap-2 bg-[#FAF5EB] border-3 border-[#263238] shadow-[4px_4px_0px_#263238] rounded-3xl p-1.5">
          <div className="flex items-center bg-[#4D6482] border-2 border-[#263238] rounded-[20px] px-1.5 py-1 text-white gap-1 shadow-[2px_2px_0px_#263238] shrink-0">
            <button type="button" onClick={() => fileInputRef.current?.click()} className="p-1 hover:scale-110 active:scale-95 transition-transform" title="Attach file">
              <Plus size={20} strokeWidth={3} />
            </button>
            <div className="w-[2px] h-4 bg-white/30 rounded-full" />
            <button type="button" onClick={toggleVoiceInput} className={`p-1 hover:scale-110 active:scale-95 transition-transform ${isListening ? "text-[#F7695F] animate-pulse" : "text-white"}`} title="Voice input">
              <Mic size={20} strokeWidth={2.5} />
            </button>
          </div>
          
          <textarea
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              e.target.style.height = 'auto';
              e.target.style.height = Math.min(e.target.scrollHeight, 100) + 'px';
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSendMessage();
              }
            }}
            placeholder={isListening ? "Listening..." : "Message Sage..."}
            className="flex-1 max-h-[100px] min-h-[40px] bg-transparent border-none py-2 px-1 resize-none focus:outline-none text-sm font-bold text-[#263238] placeholder-gray-500"
            rows="1"
          />

          <button type="submit" disabled={isTyping || (!input.trim() && attachments.length === 0)} className="bg-[#F7695F] text-white border-2 border-[#263238] shadow-[2px_2px_0px_#263238] rounded-[20px] p-2.5 hover:bg-[#e2574d] hover:translate-y-0.5 hover:shadow-[1px_1px_0px_#263238] disabled:opacity-50 disabled:pointer-events-none transition-all flex items-center justify-center shrink-0">
            <Send size={18} strokeWidth={2.5} className="translate-x-[1px] translate-y-[1px]" />
          </button>
        </form>
      </div>
    </div>
  );
}
