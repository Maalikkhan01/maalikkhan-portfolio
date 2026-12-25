import { normalizeContactForm } from "./normalizeContactForm";
import { contactSubjects } from "../data/contact";
import { contactConfig } from "../config/contact";

const { limits } = contactConfig;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(formData) {
  const errors = {};

  const { name, email, subject, message } = normalizeContactForm(formData);

  if (!name) {
    errors.name = "Please enter your name.";
  } else if (name.length < limits.name.min || name.length > limits.name.max) {
    errors.name = `Name must contain ${limits.name.min} to ${limits.name.max} characters.`;
  }

  if (!email) {
    errors.email = "Please enter your email address.";
  } else if (email.length > limits.email.max || !EMAIL_PATTERN.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!contactSubjects.includes(subject)) {
    errors.subject = "Please select a valid subject.";
  }

  if (!message) {
    errors.message = "Please enter your message.";
  } else if (message.length < limits.message.min) {
    errors.message = `Please enter at least ${limits.message.min} characters.`;
  } else if (message.length > limits.message.max) {
    errors.message = `Message cannot exceed ${limits.message.max} characters.`;
  }

  return errors;
}
