import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  FileDown,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim()) nextErrors.subject = 'Please add a short subject.';
    if (formData.message.trim().length < 10) {
      nextErrors.message = 'Please write at least 10 characters.';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    // Replace this simulated delay with Formspree, EmailJS, or your backend API endpoint.
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 850);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const mailtoHref = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
    formData.subject || 'Portfolio Inquiry'
  )}&body=${encodeURIComponent(
    `Hi Prajkta,\n\n${formData.message}\n\nBest,\n${formData.name} (${formData.email})`
  )}`;

  const socialCards = [
    { name: 'GitHub', href: personalInfo.socials.github, icon: Github },
    { name: 'LinkedIn', href: personalInfo.socials.linkedin, icon: Linkedin },
    { name: 'Resume', href: personalInfo.resumeUrl, icon: FileDown },
    { name: 'Email', href: `mailto:${personalInfo.email}`, icon: Mail },
  ];

  return (
    <section id="contact" className="section">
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
            04 / Contact
          </span>
          <h2 className="section-title">
            Let&apos;s build something <span className="gradient-text">meaningful</span>
          </h2>
          <p className="section-subtitle">
            Whether you have an internship opportunity, a collaboration idea, or just want to say hello—my inbox is open.
          </p>
        </motion.div>

        <div className="contact-grid">
          {/* Left: Info & Socials */}
          <motion.div
            className="contact-info-stack"
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="glass-card contact-intro-card">
              <h3 className="contact-heading">
                Open for internships, projects &amp; developer conversations.
              </h3>
              <p className="about-text">
                I&apos;m currently pursuing my 3rd year of B.Tech in Computer Science Engineering and actively looking to learn, contribute, and grow as a Software Developer.
              </p>

              <div className="contact-detail-list">
                <div className="contact-detail-item">
                  <div className="contact-detail-left">
                    <div className="contact-icon-wrap">
                      <Mail size={18} />
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <div className="contact-detail-label">Email</div>
                      <div className="contact-detail-value">{personalInfo.email}</div>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="copy-btn"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    title={copied ? 'Copied!' : 'Copy email'}
                  >
                    {copied ? <Check size={15} color="#34d399" /> : <Copy size={15} />}
                  </button>
                </div>

                <div className="contact-detail-item">
                  <div className="contact-detail-left">
                    <div className="contact-icon-wrap">
                      <GraduationCap size={18} />
                    </div>
                    <div>
                      <div className="contact-detail-label">Education</div>
                      <div className="contact-detail-value">
                        {personalInfo.educationFull} · 3rd Yr
                      </div>
                    </div>
                  </div>
                </div>

                <div className="contact-detail-item">
                  <div className="contact-detail-left">
                    <div className="contact-icon-wrap">
                      <MapPin size={18} />
                    </div>
                    <div>
                      <div className="contact-detail-label">Location</div>
                      <div className="contact-detail-value">{personalInfo.location}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-card contact-socials-card">
              <div className="contact-socials-title">Find me online</div>
              <div className="social-link-grid">
                {socialCards.map((social) => {
                  const Icon = social.icon;
                  const isNewTab = social.href.startsWith('http') || social.href.endsWith('.html') || social.href.endsWith('.pdf');
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target={isNewTab ? '_blank' : undefined}
                      rel={isNewTab ? 'noreferrer' : undefined}
                      className="social-link-card"
                    >
                      <span className="social-link-card-left">
                        <Icon size={17} color="#c4b5fd" />
                        <span>{social.name}</span>
                      </span>
                      <ArrowUpRight size={15} color="#6e7b97" />
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Right: Working Contact Form */}
          <motion.div
            className="glass-card contact-form-card"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  className="form-success-state"
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                >
                  <div className="success-icon-circle">
                    <CheckCircle2 size={34} />
                  </div>
                  <h3 className="success-title">Message received!</h3>
                  <p className="success-desc">
                    Thank you for reaching out, <strong>{formData.name}</strong>. Your message passed validation and is ready—you can also send it directly via your email app below.
                  </p>
                  <div className="success-actions">
                    <a href={mailtoHref} className="btn btn-primary">
                      <Mail size={16} />
                      Open in Email App
                    </a>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => {
                        setFormData(INITIAL_FORM);
                        setSubmitted(false);
                      }}
                    >
                      Send Another
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  className="contact-form"
                  onSubmit={handleSubmit}
                  noValidate
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="contact-name" className="form-label">
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        className={`form-input ${errors.name ? 'invalid' : ''}`}
                        placeholder="Aarav Sharma"
                        value={formData.name}
                        onChange={handleChange}
                        autoComplete="name"
                      />
                      {errors.name && <span className="form-error">{errors.name}</span>}
                    </div>

                    <div className="form-group">
                      <label htmlFor="contact-email" className="form-label">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        className={`form-input ${errors.email ? 'invalid' : ''}`}
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        autoComplete="email"
                      />
                      {errors.email && <span className="form-error">{errors.email}</span>}
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-subject" className="form-label">
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      className={`form-input ${errors.subject ? 'invalid' : ''}`}
                      placeholder="Internship opportunity / Project collaboration"
                      value={formData.subject}
                      onChange={handleChange}
                    />
                    {errors.subject && <span className="form-error">{errors.subject}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-message" className="form-label">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      className={`form-textarea ${errors.message ? 'invalid' : ''}`}
                      placeholder="Tell me a bit about your project, role, or message..."
                      value={formData.message}
                      onChange={handleChange}
                    />
                    {errors.message && <span className="form-error">{errors.message}</span>}
                  </div>

                  <div className="form-submit-row">
                    <span className="form-note">
                      Client-side validated demo form · Email app handoff ready
                    </span>
                    <button
                      type="submit"
                      className="btn btn-primary"
                      disabled={submitting}
                    >
                      {submitting ? (
                        <>
                          <span className="spinner" aria-hidden="true" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message
                          <Send size={16} />
                        </>
                      )}
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
