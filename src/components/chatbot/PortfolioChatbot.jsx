import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Maximize2,
  MessageSquareText,
  Minus,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import {
  QUICK_QUESTIONS,
  WELCOME_MESSAGE,
  askPortfolioAssistant,
} from '../../utils/chatbotEngine';
import profilePhoto from '../../assets/prajkta-profile.jpg';
import ChatMessage from './ChatMessage';
import QuickQuestions from './QuickQuestions';
import TypingIndicator from './TypingIndicator';

function formatTime() {
  return new Date().toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function createWelcomeMessage() {
  return {
    id: `bot-welcome-${Date.now()}`,
    sender: 'bot',
    text: WELCOME_MESSAGE,
    time: formatTime(),
  };
}

export default function PortfolioChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);
  const [messages, setMessages] = useState(() => [createWelcomeMessage()]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const typingTimerRef = useRef(null);

  const showQuickQuestions = messages.length === 1 && !isTyping;

  useEffect(() => {
    if (isOpen && !isMinimized) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping, isOpen, isMinimized]);

  useEffect(() => {
    if (isOpen && !isMinimized) {
      const id = window.setTimeout(() => inputRef.current?.focus(), 220);
      return () => window.clearTimeout(id);
    }
    return undefined;
  }, [isOpen, isMinimized]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
        setIsMinimized(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  useEffect(() => {
    return () => {
      if (typingTimerRef.current) window.clearTimeout(typingTimerRef.current);
    };
  }, []);

  const handleOpen = () => {
    setIsOpen(true);
    setIsMinimized(false);
    setHasUnread(false);
  };

  const handleClose = () => {
    setIsOpen(false);
    setIsMinimized(false);
  };

  const handleMinimize = () => {
    setIsMinimized((prev) => !prev);
  };

  const handleReset = () => {
    if (typingTimerRef.current) window.clearTimeout(typingTimerRef.current);
    setIsTyping(false);
    setMessages([createWelcomeMessage()]);
    setInput('');
    inputRef.current?.focus();
  };

  const sendMessage = async (rawText) => {
    const trimmed = rawText.trim();
    if (!trimmed || isTyping) return;

    const userMsg = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: trimmed,
      time: formatTime(),
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setIsTyping(true);

    // Fetch reply (uses optional AI API if configured, else accurate local engine)
    const replyPromise = askPortfolioAssistant(trimmed, nextHistory);
    const delayMs = 650 + Math.min(trimmed.length * 10, 320);

    const [reply] = await Promise.all([
      replyPromise,
      new Promise((resolve) => {
        typingTimerRef.current = window.setTimeout(resolve, delayMs);
      }),
    ]);

    const botMsg = {
      id: `bot-${Date.now()}`,
      sender: 'bot',
      text: reply.text,
      actions: reply.actions || [],
      time: formatTime(),
    };

    setMessages((prev) => [...prev, botMsg]);
    setIsTyping(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleSectionLinkClick = () => {
    if (window.innerWidth <= 640) {
      setIsMinimized(true);
    }
  };

  return (
    <div className="cb-root" aria-live="polite">
      <AnimatePresence mode="wait">
        {isOpen && isMinimized && (
          <motion.div
            key="cb-minimized"
            className="cb-minimized-bar"
            initial={{ opacity: 0, y: 18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.94 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <button
              type="button"
              className="cb-minimized-expand"
              onClick={handleMinimize}
              aria-label="Restore chat window"
            >
              <span className="cb-header-avatar small">
                <img src={profilePhoto} alt="" />
                <span className="cb-online-dot" />
              </span>
              <span className="cb-minimized-title">
                Prajkta&apos;s Assistant
              </span>
              <Maximize2 size={14} className="cb-minimized-icon" />
            </button>
            <button
              type="button"
              className="cb-icon-btn"
              onClick={handleClose}
              aria-label="Close chat"
            >
              <X size={15} />
            </button>
          </motion.div>
        )}

        {isOpen && !isMinimized && (
          <motion.section
            key="cb-window"
            className="cb-window"
            role="dialog"
            aria-label="Prajkta's Portfolio Assistant chat"
            initial={{ opacity: 0, y: 24, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.94 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Header */}
            <header className="cb-header">
              <div className="cb-header-info">
                <div className="cb-header-avatar">
                  <img src={profilePhoto} alt="Prajkta Rajesh Humane" />
                  <span className="cb-online-dot" />
                </div>
                <div>
                  <h3 className="cb-header-title">
                    Prajkta&apos;s Assistant
                    <Sparkles size={13} className="cb-sparkle-icon" />
                  </h3>
                  <p className="cb-header-status">
                    Portfolio AI Guide · Online
                  </p>
                </div>
              </div>

              <div className="cb-header-controls">
                <button
                  type="button"
                  className="cb-icon-btn"
                  onClick={handleReset}
                  aria-label="Reset conversation"
                  title="Reset chat"
                >
                  <RotateCcw size={15} />
                </button>
                <button
                  type="button"
                  className="cb-icon-btn"
                  onClick={handleMinimize}
                  aria-label="Minimize chat"
                  title="Minimize"
                >
                  <Minus size={16} />
                </button>
                <button
                  type="button"
                  className="cb-icon-btn close"
                  onClick={handleClose}
                  aria-label="Close chat"
                  title="Close"
                >
                  <X size={16} />
                </button>
              </div>
            </header>

            {/* Messages Body */}
            <div className="cb-body">
              {messages.map((msg) => (
                <ChatMessage
                  key={msg.id}
                  message={msg}
                  onActionClick={handleSectionLinkClick}
                />
              ))}

              <AnimatePresence>
                {isTyping && <TypingIndicator key="typing" />}
              </AnimatePresence>

              {showQuickQuestions && (
                <QuickQuestions
                  questions={QUICK_QUESTIONS}
                  onSelect={sendMessage}
                  disabled={isTyping}
                />
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Composer */}
            <form className="cb-input-bar" onSubmit={handleSubmit}>
              <input
                ref={inputRef}
                type="text"
                className="cb-input"
                placeholder="Ask about skills, projects, contact..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                maxLength={280}
                aria-label="Type your message"
              />
              <motion.button
                type="submit"
                className="cb-send-btn"
                disabled={!input.trim() || isTyping}
                aria-label="Send message"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.94 }}
              >
                <Send size={16} />
              </motion.button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Floating Launcher Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            key="cb-launcher-wrap"
            className="cb-launcher-wrap"
            initial={{ opacity: 0, scale: 0.7, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.75, y: 12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.button
              type="button"
              className="cb-launcher-tooltip"
              onClick={handleOpen}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.4, duration: 0.4 }}
            >
              Ask AI about Prajkta
            </motion.button>

            <motion.button
              type="button"
              className="cb-launcher"
              onClick={handleOpen}
              aria-label="Open Prajkta's Portfolio Assistant chatbot"
              whileHover={{ scale: 1.08, y: -2 }}
              whileTap={{ scale: 0.94 }}
            >
              <span className="cb-launcher-ring" aria-hidden="true" />
              <MessageSquareText size={24} />
              {hasUnread && <span className="cb-unread-dot" aria-hidden="true" />}
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
