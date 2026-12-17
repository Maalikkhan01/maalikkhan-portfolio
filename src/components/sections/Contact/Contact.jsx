import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

import {
  Mail,
  MapPin,
  ArrowUpRight,
  Send,
  MessageCircle,
  Info,
} from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa";

import {
  contactInfo,
  socialLinks,
  contactSubjects,
} from "../../../data/contact";

import "./Contact.css";

const socialIcons = {
  github: FaGithub,
  linkedin: FaLinkedin,
};

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

function Contact() {
  const [formData, setFormData] = useState(initialForm);
  const [feedback, setFeedback] = useState("");
  const reduceMotion = useReducedMotion();

  const reveal = {
    initial: reduceMotion ? false : { opacity: 0, y: 20 },

    whileInView: {
      opacity: 1,
      y: 0,
    },

    viewport: {
      once: true,
      amount: 0.1,
    },

    transition: {
      duration: reduceMotion ? 0 : 0.5,
    },
  };

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setFeedback("");
  }

  function handleSubmit(event) {
    event.preventDefault();

    const name = formData.name.trim();
    const email = formData.email.trim();
    const subject = formData.subject.trim();
    const message = formData.message.trim();

    if (!name || !email || !subject || !message) {
      setFeedback("Please complete all required fields.");
      return;
    }

    const emailSubject = encodeURIComponent(subject);

    const emailBody = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`,
    );

    const mailto =
      `mailto:${contactInfo.email}` +
      `?subject=${emailSubject}&body=${emailBody}`;

    setFeedback(
      "Your email draft is ready. Complete and send it using your email application.",
    );

    window.location.href = mailto;
  }

  return (
    <section
      id="contact"
      className="mk-contact layout-section"
      aria-labelledby="contact-heading"
    >
      <div className="layout-container">
        <motion.header className="mk-contact-header" {...reveal}>
          <p className="mk-contact-eyebrow">
            <span aria-hidden="true" />
            07 / GET IN TOUCH
          </p>

          <h2 id="contact-heading">
            Let's build something <span>meaningful.</span>
          </h2>

          <p className="mk-contact-description">
            Have an opportunity, an interesting project, or an idea worth
            exploring? I'd love to hear from you.
          </p>
        </motion.header>

        <div className="mk-contact-grid">
          <motion.div className="mk-contact-information" {...reveal}>
            <div className="mk-contact-intro">
              <div className="mk-contact-icon">
                <MessageCircle size={24} aria-hidden="true" />
              </div>

              <p className="mk-contact-label">START A CONVERSATION</p>

              <h3>Good work starts with a conversation.</h3>

              <p>{contactInfo.description}</p>
            </div>

            <div className="mk-contact-availability">
              <span className="mk-contact-status-dot" aria-hidden="true" />

              <div>
                <strong>{contactInfo.availability}</strong>

                <p>Internships, entry-level roles and collaborations.</p>
              </div>
            </div>

            <div className="mk-contact-details">
              <div className="mk-contact-detail">
                <div className="mk-contact-detail-icon">
                  <Mail size={20} aria-hidden="true" />
                </div>

                <div>
                  <p className="mk-contact-label">EMAIL</p>

                  <a href={`mailto:${contactInfo.email}`}>
                    {contactInfo.email}
                  </a>
                </div>
              </div>

              <div className="mk-contact-detail">
                <div className="mk-contact-detail-icon">
                  <MapPin size={20} aria-hidden="true" />
                </div>

                <div>
                  <p className="mk-contact-label">BASED IN</p>
                  <p>{contactInfo.location}</p>
                </div>
              </div>
            </div>

            <div className="mk-contact-socials">
              <p className="mk-contact-label">FIND ME ONLINE</p>

              <div className="mk-contact-social-list">
                {socialLinks.map((social) => {
                  const Icon = socialIcons[social.id];

                  return (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mk-contact-social"
                      aria-label={`${social.label} (opens in a new tab)`}
                    >
                      <Icon size={19} aria-hidden="true" />

                      <span>{social.label}</span>

                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          <motion.div className="mk-contact-form-card" {...reveal}>
            <div className="mk-contact-form-header">
              <p className="mk-contact-label">DIRECT MESSAGE</p>

              <h3>Tell me about your idea.</h3>

              <p>Complete the fields below to prepare an email.</p>
            </div>

            <form
              className="mk-contact-form"
              onSubmit={handleSubmit}
              aria-describedby="contact-form-note"
            >
              <div className="mk-contact-form-row">
                <div className="mk-contact-field">
                  <label htmlFor="contact-name">
                    Your name <span>*</span>
                  </label>

                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={handleChange}
                    maxLength={100}
                    required
                  />
                </div>

                <div className="mk-contact-field">
                  <label htmlFor="contact-email">
                    Email address <span>*</span>
                  </label>

                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    maxLength={254}
                    required
                  />
                </div>
              </div>

              <div className="mk-contact-field">
                <label htmlFor="contact-subject">
                  What's this about? <span>*</span>
                </label>

                <select
                  id="contact-subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                >
                  <option value="" disabled>
                    Select a subject
                  </option>

                  {contactSubjects.map((subject) => (
                    <option key={subject} value={subject}>
                      {subject}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mk-contact-field">
                <label htmlFor="contact-message">
                  Your message <span>*</span>
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  rows={6}
                  placeholder="Tell me a little about your opportunity or project..."
                  value={formData.message}
                  onChange={handleChange}
                  maxLength={1000}
                  aria-describedby="contact-message-count"
                  required
                />

                <p
                  id="contact-message-count"
                  className="mk-contact-character-count"
                >
                  {formData.message.length} / 1000
                </p>
              </div>

              <button type="submit" className="mk-contact-submit">
                Open email draft
                <Send size={18} aria-hidden="true" />
              </button>

              <div id="contact-form-note" className="mk-contact-form-note">
                <Info size={16} aria-hidden="true" />

                <p>
                  This form opens your email application. No message is sent
                  automatically.
                </p>
              </div>

              <p
                className="mk-contact-feedback"
                role="status"
                aria-live="polite"
              >
                {feedback}
              </p>
            </form>
          </motion.div>
        </div>

        <div className="mk-contact-bottom">
          <p>Open to ideas. Ready to collaborate.</p>

          <a href="#projects">
            Explore my work
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
