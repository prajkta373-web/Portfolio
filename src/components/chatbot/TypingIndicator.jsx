import { motion } from 'framer-motion';
import profilePhoto from '../../assets/prajkta-profile.jpg';

export default function TypingIndicator() {
  return (
    <motion.div
      className="cb-msg-row bot"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -4 }}
      transition={{ duration: 0.2 }}
      aria-label="Assistant is typing"
    >
      <div className="cb-msg-avatar" aria-hidden="true">
        <img src={profilePhoto} alt="" />
      </div>
      <div className="cb-bubble bot cb-typing-bubble">
        {[0, 1, 2].map((dot) => (
          <motion.span
            key={dot}
            className="cb-typing-dot"
            animate={{ y: [0, -5, 0], opacity: [0.45, 1, 0.45] }}
            transition={{
              duration: 0.8,
              repeat: Infinity,
              delay: dot * 0.16,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>
    </motion.div>
  );
}
