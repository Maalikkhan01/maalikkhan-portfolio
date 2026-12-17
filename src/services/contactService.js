const CONTACT_API_URL = "https://api.web3forms.com/submit";

const REQUEST_TIMEOUT = 15000;

export async function sendContactMessage(formData, captchaToken) {
  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim();

  // Validate Web3Forms access key
  if (
    !accessKey ||
    !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
      accessKey,
    )
  ) {
    throw new Error(
      "The contact service is currently unavailable. Please contact me directly by email.",
    );
  }

  // Validate CAPTCHA token
  if (!captchaToken) {
    throw new Error("Please complete the security verification.");
  }

  // Prepare submission payload
  const payload = {
    access_key: accessKey,

    name: formData.name.trim(),

    email: formData.email.trim(),

    subject: `Portfolio Inquiry: ${formData.subject.trim()}`,

    message: formData.message.trim(),

    from_name: "Maalik Portfolio",

    botcheck: formData.botcheck || "",

    "h-captcha-response": captchaToken,
  };

  // Configure request timeout
  const controller = new AbortController();

  const timeoutId = setTimeout(() => {
    controller.abort();
  }, REQUEST_TIMEOUT);

  try {
    const response = await fetch(CONTACT_API_URL, {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },

      body: JSON.stringify(payload),

      signal: controller.signal,
    });

    const result = await response.json();

    // Verify API response
    if (!response.ok || result.success !== true) {
      throw new Error(
        "Unable to send your message. Please try again later or contact me directly by email.",
      );
    }

    return {
      success: true,
      message: "Your message has been submitted successfully.",
    };
  } catch (error) {
    // Handle request timeout
    if (error.name === "AbortError") {
      throw new Error(
        "The request timed out. Delivery could not be confirmed.",
      );
    }

    // Handle network errors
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
