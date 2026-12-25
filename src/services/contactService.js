import { normalizeContactForm } from "../utils/normalizeContactForm";
import { validateContactForm } from "../utils/contactValidation";
import { contactConfig } from "../config/contact";

const ACCESS_KEY_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function sendContactMessage(formData, captchaToken) {
  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim();

  if (!accessKey || !ACCESS_KEY_PATTERN.test(accessKey)) {
    throw new Error(
      "The contact service is currently unavailable. Please contact me directly by email.",
    );
  }

  if (!captchaToken) {
    throw new Error("Please complete the security verification.");
  }

  const normalized = normalizeContactForm(formData);
  const errors = validateContactForm(normalized);

  if (Object.keys(errors).length > 0) {
    throw new Error("Please provide valid contact information.");
  }

  const payload = {
    access_key: accessKey,
    name: normalized.name,
    email: normalized.email,
    subject: `${contactConfig.subjectPrefix}: ${normalized.subject}`,
    message: normalized.message,
    from_name: contactConfig.senderName,
    botcheck: normalized.botcheck,
    "h-captcha-response": captchaToken,
  };

  const controller = new AbortController();

  const timeoutId = setTimeout(() => {
    controller.abort();
  }, contactConfig.requestTimeout);

  try {
    const response = await fetch(contactConfig.apiUrl, {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },

      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    let result;

    try {
      result = await response.json();
    } catch (error) {
      if (error?.name === "AbortError") {
        throw error;
      }

      throw new Error(
        "The contact service returned an unexpected response. Please try again later.",
      );
    }

    if (!response.ok || result?.success !== true) {
      throw new Error(
        "Unable to send your message. Please try again later or contact me directly by email.",
      );
    }

    return {
      success: true,
      message: "Your message has been submitted successfully.",
    };
  } catch (error) {
    if (error?.name === "AbortError") {
      throw new Error(
        "The request timed out. Delivery could not be confirmed.",
      );
    }

    if (error instanceof TypeError) {
      throw new Error(
        "Unable to connect to the contact service. Please check your internet connection.",
      );
    }

    throw error;
  } finally {
    clearTimeout(timeoutId);
  }
}
