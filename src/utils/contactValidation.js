import { contactSubjects } from "../data/contact";

export function validateContactForm(formData) {
  const errors = {};

  const name = formData.name.trim();
  const email = formData.email.trim();
  const subject = formData.subject.trim();
  const message = formData.message.trim();

  if (!name) {
    errors.name = "Please enter your name.";
  } else if (name.length < 2 || name.length > 100) {
    errors.name = "Name must contain 2 to 100 characters.";
  }

  if (!email) {
    errors.email = "Please enter your email address.";
  } else if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!contactSubjects.includes(subject)) {
    errors.subject = "Please select a valid subject.";
  }

  if (!message) {
    errors.message = "Please enter your message.";
  } else if (message.length < 10) {
    errors.message = "Please enter at least 10 characters.";
  } else if (message.length > 1000) {
    errors.message = "Message cannot exceed 1000 characters.";
  }

  return errors;
}
