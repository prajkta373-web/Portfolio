import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  Eye,
  Github,
} from 'lucide-react';
import { personalInfo, projects } from '../data/portfolioData';
import ProjectPreview from './ProjectPreview';
import ProjectModal from './ProjectModal';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="section">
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
            03 / Featured Projects
          </span>
          <h2 className="section-title">
            Selected work &amp; <span className="gradient-text">interactive builds</span>
          </h2>
          <p className="section-subtitle">
            Hands-on applications built to sharpen frontend logic, responsive design, and clean user experiences. Try the live previews directly below.
          </p>
        </motion.div>

        <div className="projects-stack">
          {projects.map((project, idx) => (
            <motion.article
              key={project.id}
              className={`glass-card project-showcase ${idx % 2 === 1 ? 'reversed' : ''}`}
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Left/Alternating Interactive Preview */}
              <div className="project-visual-pane">
                <ProjectPreview type={project.previewType} />
              </div>

              {/* Project Details */}
              <div className="project-info-pane">
                <div className="project-meta-top">
                  <span className="project-type">{project.type}</span>
                  <span className="project-index">PROJECT {project.index}</span>
                </div>

                <h3 className="project-title">{project.title}</h3>
                <p className="project-tagline">{project.tagline}</p>
                <p className="project-description">{project.description}</p>

                <ul className="project-highlights">
                  {project.highlights.slice(0, 3).map((item) => (
                    <li key={item}>
                      <CheckCircle2 size={16} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="project-tech-row">
                  {project.tech.map((tech) => (
                    <span key={tech} className="tech-chip">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-actions">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary"
                  >
                    <Github size={17} />
                    GitHub Repo
                    <ArrowUpRight size={15} />
                  </a>

                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setSelectedProject(project)}
                  >
                    <Eye size={16} />
                    Project Details
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Balanced follow-up banner */}
        <motion.div
          className="glass-card github-more-banner"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
        >
          <div>
            <h3 className="github-more-title">More projects &amp; experiments coming soon</h3>
            <p className="github-more-sub">
              I&apos;m actively building React interfaces and practicing C++ problem solving on GitHub.
            </p>
          </div>
          <a
            href={personalInfo.socials.github}
            target="_blank"
            rel="noreferrer"
            className="btn btn-secondary"
          >
            <Github size={17} />
            Explore GitHub
            <ArrowUpRight size={15} />
          </a>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
