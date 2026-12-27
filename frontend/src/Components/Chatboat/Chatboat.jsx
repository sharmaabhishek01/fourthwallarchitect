import React, { useState, useEffect, useRef, useCallback } from "react";
import { FiSend, FiX } from "react-icons/fi";
import { IoChatbubblesOutline } from "react-icons/io5";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import "./Chatboat.css";
import "../extras.css";

// Set REACT_APP_CHAT_API_URL to your deployed backend URL for production
const API_URL =
  process.env.REACT_APP_CHAT_API_URL || "http://127.0.0.1:8000/api/chat";

const loadingMessages = [
  "Thinking...",
  "Analyzing your question...",
  "Searching for the best answer...",
  "Processing your request...",
  "Almost there...",
];

const suggestions = [
  "What services do you offer?",
  "Show me your projects",
  "How do I start a project?",
];

const initialMessages = [
  {
    id: "welcome-1",
    sender: "bot",
    text: "👋 Welcome to Fourth Wall Architect! I'm your AI assistant. I can help you explore our services, projects, and solutions. What would you like to know?",
  },
  {
    id: "welcome-2",
    sender: "bot",
    text: "Let's bring your architectural vision to life. Ask me about our projects, services, or design solutions.",
  },
];

// crypto.randomUUID only exists in secure contexts (https / localhost).
// Fallback prevents a crash on plain http.
const generateId = () => {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
};

// Open links from bot replies in a new tab
const markdownComponents = {
  a: ({ children, href }) => (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  ),
};

const Chatboat = ({ defaultOpen = false }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [message, setMessage] = useState("");
  const [chatLog, setChatLog] = useState(initialMessages);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState(loadingMessages[0]);
  const [conversationId] = useState(generateId);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const abortRef = useRef(null);
  const isLoadingRef = useRef(false); // blocks double-sends before state updates

  // Loading message animation
  useEffect(() => {
    if (!isLoading) {
      setLoadingMessage(loadingMessages[0]);
      return;
    }

    let index = 0;
    const interval = setInterval(() => {
      index = (index + 1) % loadingMessages.length;
      setLoadingMessage(loadingMessages[index]);
    }, 1500);

    return () => clearInterval(interval);
  }, [isLoading]);

  // FIX: auto-scroll to the newest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [chatLog, isLoading, isOpen]);

  // Focus input when the chat opens
  useEffect(() => {
    if (!isOpen) return;
    const t = setTimeout(() => inputRef.current?.focus(), 200);
    return () => clearTimeout(t);
  }, [isOpen]);

  // FIX: cancel in-flight request on unmount
  useEffect(() => {
    return () => abortRef.current?.abort();
  }, []);

  // Close on Escape
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => e.key === "Escape" && setIsOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  const sendMessage = useCallback(
    async (rawText) => {
      const userMessage = rawText.trim();
      if (!userMessage || isLoadingRef.current) return;

      isLoadingRef.current = true;

      setChatLog((prev) => [...prev, { id: generateId(), sender: "user", text: userMessage }]);
      setMessage("");
      setIsLoading(true);

      const controller = new AbortController();
      abortRef.current = controller;
      const timeout = setTimeout(() => controller.abort(), 60000); // FIX: never hang forever

      try {
        const response = await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            conversation_id: conversationId,
            message: userMessage,
          }),
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Server error: ${response.status}`);
        }

        const data = await response.json();

        // FIX: guard against empty / malformed responses
        const reply =
          typeof data?.message === "string" && data.message.trim()
            ? data.message
            : "I couldn't generate a response for that. Could you try rephrasing your question?";

        setChatLog((prev) => [...prev, { id: generateId(), sender: "bot", text: reply }]);
      } catch (error) {
        console.error("Chatbot error:", error);

        setChatLog((prev) => [
          ...prev,
          {
            id: generateId(),
            sender: "bot",
            text:
              error.name === "AbortError"
                ? "The assistant is taking too long to respond. Please try again."
                : "I'm sorry, but I'm having trouble connecting to the assistant right now. Please try again shortly.",
          },
        ]);
      } finally {
        clearTimeout(timeout);
        isLoadingRef.current = false;
        setIsLoading(false);
        setTimeout(() => inputRef.current?.focus(), 0); // FIX: keep focus in the input
      }
    },
    [conversationId]
  );

  const handleKeyDown = (e) => {
    // FIX: ignore Enter while composing with an IME
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      sendMessage(message);
    }
  };

  const showSuggestions = chatLog.length === initialMessages.length && !isLoading;

  return (
    <div className="chatbot-container">
      {/* Chat window */}
      <div
        className={`chatbot-box ${isOpen ? "open" : ""}`}
        role="dialog"
        aria-label="Chat with Fourth Wall Architect"
        aria-hidden={!isOpen}
      >
        {/* Header */}
        <div className="chatbot-header">
          <div className="header-avatar">FW</div>

          <div className="header-info">
            <span className="header-title">Fourth Wall Architect</span>
            <span className="header-status">
              <span className="online-indicator"></span>
              Online now
            </span>
          </div>

          <button
            type="button"
            className="close-btn"
            onClick={() => setIsOpen(false)}
            aria-label="Close chat"
          >
            <FiX />
          </button>
        </div>

        {/* Chat body */}
        <div className="chatbot-body">
          <div className="chatbot-messages" aria-live="polite">
            {chatLog.map((chat) => (
              <div key={chat.id} className={`message ${chat.sender}`}>
                {chat.sender === "bot" && <div className="bot-avatar">FW</div>}

                {chat.sender === "bot" ? (
                  <div className="bot-message-content">
                    <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
                      {chat.text}
                    </ReactMarkdown>
                  </div>
                ) : (
                  <div className="user-message-content">{chat.text}</div>
                )}
              </div>
            ))}

            {showSuggestions && (
              <div className="suggestions">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    className="suggestion-chip"
                    onClick={() => sendMessage(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            {isLoading && (
              <div className="message bot">
                <div className="bot-avatar">FW</div>
                <div className="bot-message-content loading-message">
                  <span className="typing-dots" aria-hidden="true">
                    <span></span>
                    <span></span>
                    <span></span>
                  </span>
                  <span className="loading-text">{loadingMessage}</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="chatbot-input">
            <div className="input-wrap">
              <input
                ref={inputRef}
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type your message..."
                aria-label="Type your message"
                maxLength={1000}
              />

              <button
                type="button"
                onClick={() => sendMessage(message)}
                disabled={isLoading || !message.trim()}
                aria-label="Send message"
              >
                <FiSend className="send-icon" />
              </button>
            </div>

            <p className="chatbot-footer-note">AI assistant. Responses may not always be accurate.</p>
          </div>
        </div>
      </div>

      {/* Toggle button */}
      <button
        type="button"
        className={`chatbot-toggle ${isOpen ? "is-open" : ""}`}
        onClick={() => setIsOpen((o) => !o)}
        aria-label={isOpen ? "Close chat" : "Open chat"}
        aria-expanded={isOpen}
      >
        <IoChatbubblesOutline className="chat-icon" />
        <FiX className="close-icon" />
      </button>
    </div>
  );
};

export default Chatboat;