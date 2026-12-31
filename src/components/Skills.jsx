import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Atom,
  Braces,
  Cpu,
  FileCode2,
  Palette,
  Terminal,
} from 'lucide-react';
import {
  foundations,
  skillCategories,
  skills,
} from '../data/portfolioData';

const skillIcons = {
  C: Terminal,
  'C++': Cpu,
  HTML: FileCode2,
  CSS: Palette,
  JavaScript: Braces,
  React: Atom,
};

function hexToRgba(hex, alpha) {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.substring(0, 2), 16);
  const g = parseInt(clean.substring(2, 4), 16);
  const b = parseInt(clean.substring(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredSkills =
    activeCategory === 'All'
      ? skills
      : skills.filter((skill) => skill.category === activeCategory);

  const handleSpotlightMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
  };

  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="skills-top-bar">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="section-eyebrow">
              <span className="dot" />
              02 / Technical Skills
            </span>
            <h2 className="section-title">
              Tools &amp; languages I <span className="gradient-text">build with</span>
            </h2>
            <p className="section-subtitle">
              Balanced across systems programming fundamentals and modern responsive frontend development.
            </p>
          </motion.div>

          <motion.div
            className="filter-tabs"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            role="tablist"
            aria-label="Filter skills by category"
          >
            {skillCategories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`filter-tab ${isActive ? 'active' : ''}`}
                  onClick={() => setActiveCategory(category)}
                >
                  {isActive && (
                    <motion.span
                      layoutId="skill-filter-pill"
                      className="filter-tab-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span>{category}</span>
                </button>
              );
            })}
          </motion.div>
        </div>

        <motion.div className="skills-grid" layout>
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, idx) => {
              const Icon = skillIcons[skill.name] || Braces;
              return (
                <motion.article
                  key={skill.name}
                  layout
                  className="glass-card skill-card"
                  style={{
                    '--skill-color': skill.color,
                    '--skill-glow': hexToRgba(skill.color, 0.2),
                  }}
                  onMouseMove={handleSpotlightMove}
                  initial={{ opacity: 0, y: 24, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -6 }}
                >
                  <div className="skill-card-top">
                    <div className="skill-icon-box">
                      <Icon size={24} />
                    </div>
                    <span className="skill-tier-badge">{skill.tier}</span>
                  </div>

                  <div className="skill-body">
                    <div className="skill-name-row">
                      <h3 className="skill-name">{skill.name}</h3>
                      <span className="skill-tag">{skill.tag}</span>
                    </div>
                    <p className="skill-desc">{skill.description}</p>
                  </div>

                  <div className="skill-progress">
                    <div className="skill-progress-meta">
                      <span>Proficiency</span>
                      <span className="skill-progress-value">{skill.level}%</span>
                    </div>
                    <div className="skill-track" role="progressbar" aria-valuenow={skill.level} aria-valuemin={0} aria-valuemax={100} aria-label={`${skill.name} proficiency`}>
                      <motion.div
                        className="skill-fill"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{
                          duration: 0.9,
                          delay: 0.15 + idx * 0.06,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      />
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        <motion.div
          className="glass-card foundations-strip"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
        >
          <span className="foundations-label">Also practicing</span>
          <div className="foundations-pills">
            {foundations.map((item) => (
              <span key={item} className="foundation-pill">
                {item}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
