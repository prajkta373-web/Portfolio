import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export default function QuickQuestions({ questions, onSelect, disabled }) {
  return (
    <motion.div
      className="cb-quick-wrap"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.12 }}
    >
      <div className="cb-quick-label">
        <Sparkles size={12} />
        <span>Quick questions</span>
      </div>
      <div className="cb-quick-list">
        {questions.map((question, idx) => (
          <motion.button
            key={question}
            type="button"
            className="cb-quick-chip"
            onClick={() => onSelect(question)}
            disabled={disabled}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24, delay: 0.08 + idx * 0.04 }}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
          >
            {question}
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}
