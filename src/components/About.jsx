import { motion } from 'framer-motion';
import {
  Briefcase,
  Compass,
  FileDown,
  FolderGit2,
  GraduationCap,
  Layers,
} from 'lucide-react';
import {
  aboutHighlights,
  journeyMilestones,
  personalInfo,
} from '../data/portfolioData';
import profilePhoto from '../assets/prajkta-profile.jpg';

const iconMap = {
  education: GraduationCap,
  goal: Briefcase,
  stack: Layers,
  projects: FolderGit2,
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-eyebrow">
            <span className="dot" />
            01 / About Me
          </span>
          <h2 className="section-title">
            Turning curiosity into <span className="gradient-text">thoughtful software</span>
          </h2>
          <p className="section-subtitle">
            A computer science student focused on strong engineering fundamentals and modern, user-first web experiences.
          </p>
        </motion.div>

        <div className="about-grid">
          {/* Narrative Card */}
          <motion.div
            className="glass-card about-story-card"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="about-lead">
              Building clean interfaces with <span className="gradient-text">React &amp; JavaScript</span>, grounded in core problem solving with C &amp; C++.
            </p>

            {personalInfo.aboutParagraphs.map((paragraph, idx) => (
              <p className="about-text" key={idx}>
                {paragraph}
              </p>
            ))}

            <div className="about-signature-row">
              <div className="about-identity">
                <div className="avatar-photo-ring">
                  <img
                    src={profilePhoto}
                    alt={personalInfo.fullName}
                    className="avatar-photo"
                  />
                </div>
                <div>
                  <div className="about-identity-name">{personalInfo.fullName}</div>
                  <div className="about-identity-role">{personalInfo.educationFull}</div>
                </div>
              </div>

              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost"
              >
                <FileDown size={16} />
                View Resume
              </a>
            </div>
          </motion.div>

          {/* Bento Highlight Cards */}
          <motion.div
            className="bento-highlights"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {aboutHighlights.map((item) => {
              const Icon = iconMap[item.id] || GraduationCap;
              return (
                <motion.div
                  key={item.id}
                  className="glass-card highlight-card"
                  variants={itemVariants}
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className={`highlight-icon ${item.accent}`}>
                    <Icon size={21} />
                  </div>
                  <div>
                    <div className="highlight-label">{item.label}</div>
                    <div className="highlight-title">{item.title}</div>
                    <div className="highlight-detail">{item.detail}</div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Learning Journey Timeline */}
        <motion.div
          className="journey-block"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          <div className="journey-heading">
            <Compass size={16} />
            <span>Learning &amp; Engineering Path</span>
          </div>

          <div className="journey-grid">
            {journeyMilestones.map((step) => (
              <motion.div
                key={step.phase}
                className="glass-card journey-card"
                variants={itemVariants}
                whileHover={{ y: -4 }}
              >
                <span className="journey-phase">{step.phase}</span>
                <h3 className="journey-title">{step.title}</h3>
                <p className="journey-desc">{step.description}</p>
                <div className="tag-row">
                  {step.tags.map((tag) => (
                    <span key={tag} className="mini-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
