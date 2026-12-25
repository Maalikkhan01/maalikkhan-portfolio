function normalizeText(value) {
  return typeof value === "string" ? value.trim() : "";
}

export function normalizeContactForm(formData = {}) {
  return {
    name: normalizeText(formData?.name),
    email: normalizeText(formData?.email),
    subject: normalizeText(formData?.subject),
    message: normalizeText(formData?.message),
    botcheck: normalizeText(formData?.botcheck),
  };
}
