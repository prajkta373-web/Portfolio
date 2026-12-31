import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Github, X } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  return (
    <motion.div
      className="modal-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <motion.div
        className="modal-content"
        initial={{ opacity: 0, scale: 0.93, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 12 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close project details"
        >
          <X size={18} />
        </button>

        <div>
          <span className="project-type">{project.type}</span>
          <h3 id="project-modal-title" className="project-title" style={{ marginTop: 8 }}>
            {project.title}
          </h3>
          <p className="project-tagline" style={{ marginTop: 6 }}>
            {project.tagline}
          </p>
        </div>

        <p className="project-description">{project.description}</p>

        <div className="modal-meta-grid">
          <div className="modal-meta-box">
            <div className="modal-meta-label">Role</div>
            <div className="modal-meta-value">{project.role}</div>
          </div>
          <div className="modal-meta-box">
            <div className="modal-meta-label">Status</div>
            <div className="modal-meta-value">{project.status}</div>
          </div>
        </div>

        <div>
          <div className="modal-section-title">Key Features</div>
          <ul className="project-highlights">
            {project.highlights.map((item) => (
              <li key={item}>
                <CheckCircle2 size={16} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="modal-section-title">What I Learned</div>
          <div className="modal-learning-box">{project.learnings}</div>
        </div>

        <div>
          <div className="modal-section-title">Built With</div>
          <div className="project-tech-row">
            {project.tech.map((tech) => (
              <span key={tech} className="tech-chip">
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="project-actions" style={{ marginTop: 6 }}>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary"
          >
            <Github size={17} />
            View on GitHub
          </a>
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Close
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
