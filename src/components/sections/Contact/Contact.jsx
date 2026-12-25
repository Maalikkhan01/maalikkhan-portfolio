import { contactConfig } from "../../../config/contact";
import useRevealAnimation from "../../../hooks/useRevealAnimation";
import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import HCaptcha from "@hcaptcha/react-hcaptcha";
import useTheme from "../../../hooks/useTheme";

import {
  Mail,
  MapPin,
  ArrowUpRight,
  Send,
  MessageCircle,
  Info,
  LoaderCircle,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa";

import {
  contactInfo,
  socialLinks,
  contactSubjects,
} from "../../../data/contact";

import { sendContactMessage } from "../../../services/contactService";
import { validateContactForm } from "../../../utils/contactValidation";

import "./Contact.css";

const socialIcons = {
  github: FaGithub,
  linkedin: FaLinkedin,
};

const HCAPTCHA_SITE_KEY = contactConfig.captchaSiteKey;

const SUBMISSION_COOLDOWN = contactConfig.submissionCooldown;

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
  botcheck: "",
};

const initialFeedback = {
  type: "",
  message: "",
};

function FieldError({ name, errors }) {
  if (!errors[name]) return null;

  return (
    <p id={`contact-${name}-error`} className="mk-contact-field-error">
      <AlertCircle size={14} aria-hidden="true" />
      {errors[name]}
    </p>
  );
}

function Contact() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [feedback, setFeedback] = useState(initialFeedback);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submittingRef = useRef(false);
  const formRef = useRef(null);

  const [captchaToken, setCaptchaToken] = useState("");
  const [captchaError, setCaptchaError] = useState("");

  const captchaRef = useRef(null);
  const lastSubmissionRef = useRef(0);

  const { theme } = useTheme();

  const reveal = useRevealAnimation({
    duration: 0.5,
    amount: 0.1,
  });

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: undefined,
    }));

    setFeedback(initialFeedback);
  }

  function handleCaptchaVerify(token) {
    setCaptchaToken(token);
    setCaptchaError("");
  }

  function handleCaptchaExpire() {
    setCaptchaToken("");
    setCaptchaError("Security verification expired. Please verify again.");
  }

  function handleCaptchaError() {
    setCaptchaToken("");
    setCaptchaError("Security verification failed to load. Please try again.");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (submittingRef.current) return;
    setFeedback(initialFeedback);

    const validationErrors = validateContactForm(formData);
    setErrors(validationErrors);
    const invalidFields = Object.keys(validationErrors);

    if (invalidFields.length > 0) {
      setFeedback({
        type: "error",
        message: "Please correct the highlighted fields.",
      });
      formRef.current?.elements.namedItem(invalidFields[0])?.focus();
      return;
    }

    if (formData.botcheck.trim()) {
      setFeedback({ type: "error", message: "Unable to submit this request." });
      return;
    }

    const elapsed = Date.now() - lastSubmissionRef.current;
    if (elapsed < SUBMISSION_COOLDOWN) {
      const remaining = Math.ceil((SUBMISSION_COOLDOWN - elapsed) / 1000);
      setFeedback({
        type: "error",
        message: `Please wait ${remaining} seconds before sending another message.`,
      });
      return;
    }

    if (!captchaToken) {
      setCaptchaError("Please complete the security verification.");
      return;
    }

    submittingRef.current = true;
    setIsSubmitting(true);
    setCaptchaError("");

    try {
      await sendContactMessage(formData, captchaToken);
      lastSubmissionRef.current = Date.now();
      setFormData(initialForm);
      setErrors({});
      setFeedback({
        type: "success",
        message: "Thank you! Your message has been submitted successfully.",
      });
    } catch (error) {
      setFeedback({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.",
      });
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
      setCaptchaToken("");
      captchaRef.current?.resetCaptcha();
    }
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
                      {Icon && <Icon size={19} aria-hidden="true" />}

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

              <p>Complete the fields below to send me a message.</p>
            </div>

            <form
              ref={formRef}
              className="mk-contact-form"
              onSubmit={handleSubmit}
              aria-describedby="contact-form-note"
              aria-busy={isSubmitting}
              noValidate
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
                    minLength={contactConfig.limits.name.min}
                    maxLength={contactConfig.limits.name.max}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={
                      errors.name ? "contact-name-error" : undefined
                    }
                    disabled={isSubmitting}
                    required
                  />

                  <FieldError name="name" errors={errors} />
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
                    maxLength={contactConfig.limits.email.max}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? "contact-email-error" : undefined
                    }
                    disabled={isSubmitting}
                    required
                  />

                  <FieldError name="email" errors={errors} />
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
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={
                    errors.subject ? "contact-subject-error" : undefined
                  }
                  disabled={isSubmitting}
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

                <FieldError name="subject" errors={errors} />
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
                  minLength={contactConfig.limits.message.min}
                  maxLength={contactConfig.limits.message.max}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message
                      ? "contact-message-count contact-message-error"
                      : "contact-message-count"
                  }
                  disabled={isSubmitting}
                  required
                />

                <p
                  id="contact-message-count"
                  className="mk-contact-character-count"
                >
                  {formData.message.length} / {contactConfig.limits.message.max}
                </p>

                <FieldError name="message" errors={errors} />
              </div>

              {/* Basic honeypot protection */}

              <div hidden aria-hidden="true">
                <input
                  type="text"
                  name="botcheck"
                  value={formData.botcheck}
                  onChange={handleChange}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <div className="mk-contact-captcha">
                <p className="mk-contact-captcha-label">
                  Security verification
                </p>
                <div className="mk-contact-captcha-widget">
                  <HCaptcha
                    ref={captchaRef}
                    sitekey={HCAPTCHA_SITE_KEY}
                    reCaptchaCompat={false}
                    theme={theme === "dark" ? "dark" : "light"}
                    size="compact"
                    onVerify={handleCaptchaVerify}
                    onExpire={handleCaptchaExpire}
                    onError={handleCaptchaError}
                    onLoad={() => setCaptchaToken("")}
                  />
                </div>
                <p className="mk-contact-captcha-note">
                  This verification helps prevent automated spam.
                </p>
                {captchaError && (
                  <p className="mk-contact-field-error" role="alert">
                    <AlertCircle size={14} aria-hidden="true" />
                    {captchaError}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="mk-contact-submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    Sending message...
                    <LoaderCircle
                      size={18}
                      className="mk-contact-spinner"
                      aria-hidden="true"
                    />
                  </>
                ) : (
                  <>
                    Send message
                    <Send size={18} aria-hidden="true" />
                  </>
                )}
              </button>

              <div id="contact-form-note" className="mk-contact-form-note">
                <Info size={16} aria-hidden="true" />

                <p>
                  Your details are submitted through Web3Forms to help me
                  respond to your inquiry. Please avoid sharing sensitive
                  information.
                </p>
              </div>

              <div
                className={`mk-contact-feedback ${
                  feedback.type ? `mk-contact-feedback--${feedback.type}` : ""
                }`}
                role="status"
                aria-live="polite"
                aria-atomic="true"
              >
                {feedback.message && (
                  <>
                    {feedback.type === "success" ? (
                      <CheckCircle size={20} aria-hidden="true" />
                    ) : (
                      <AlertCircle size={20} aria-hidden="true" />
                    )}

                    <p>{feedback.message}</p>
                  </>
                )}
              </div>
            </form>
          </motion.div>
        </div>

        <div className="mk-contact-bottom">
          <p>Open to ideas. Ready to collaborate.</p>

          <Link to="/projects">
            Explore my work
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Contact;
