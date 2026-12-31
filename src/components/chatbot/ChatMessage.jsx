import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import profilePhoto from '../../assets/prajkta-profile.jpg';

function renderBoldText(line) {
  const parts = line.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>;
    }
    return <span key={idx}>{part}</span>;
  });
}

function FormattedMessage({ text }) {
  const lines = text.split('\n');
  return (
    <div className="cb-text">
      {lines.map((line, i) => {
        if (!line.trim()) {
          return <div key={i} className="cb-spacer" />;
        }
        if (line.trim().startsWith('• ')) {
          return (
            <div key={i} className="cb-bullet-line">
              <span className="cb-bullet-dot" aria-hidden="true" />
              <span>{renderBoldText(line.trim().slice(2))}</span>
            </div>
          );
        }
        return <p key={i}>{renderBoldText(line)}</p>;
      })}
    </div>
  );
}

export default function ChatMessage({ message, onActionClick }) {
  const isBot = message.sender === 'bot';

  return (
    <motion.div
      className={`cb-msg-row ${isBot ? 'bot' : 'user'}`}
      initial={{ opacity: 0, y: 12, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
    >
      {isBot && (
        <div className="cb-msg-avatar" aria-hidden="true">
          <img src={profilePhoto} alt="" />
        </div>
      )}

      <div className="cb-msg-content">
        <div className={`cb-bubble ${isBot ? 'bot' : 'user'}`}>
          <FormattedMessage text={message.text} />

          {isBot && message.actions?.length > 0 && (
            <div className="cb-actions">
              {message.actions.map((action) => (
                <a
                  key={action.label}
                  href={action.href}
                  target={action.external ? '_blank' : undefined}
                  rel={action.external ? 'noreferrer' : undefined}
                  className="cb-action-chip"
                  onClick={() => {
                    if (action.href.startsWith('#') && onActionClick) {
                      onActionClick();
                    }
                  }}
                >
                  <span>{action.label}</span>
                  <ArrowUpRight size={12} />
                </a>
              ))}
            </div>
          )}
        </div>

        <span className="cb-timestamp">{message.time}</span>
      </div>
    </motion.div>
  );
}
