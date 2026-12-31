import { motion } from 'framer-motion';
import { personalInfo } from '../data/portfolioData';

export default function PageLoader() {
  return (
    <motion.div
      className="page-loader"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -24 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      role="status"
      aria-label="Loading portfolio"
    >
      <motion.div
        className="loader-monogram"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          className="loader-ring"
          animate={{ rotate: 360 }}
          transition={{ duration: 1.1, repeat: Infinity, ease: 'linear' }}
        />
        <span className="gradient-text">{personalInfo.initials}</span>
      </motion.div>

      <div className="loader-bar-track">
        <motion.div
          className="loader-bar-fill"
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: 0.85, ease: [0.65, 0, 0.35, 1] }}
        />
      </div>

      <motion.p
        className="loader-caption"
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.35 }}
      >
        {personalInfo.brand}
      </motion.p>
    </motion.div>
  );
}
