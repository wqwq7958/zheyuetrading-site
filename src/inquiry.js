export const contact = {
  email: "leona821129@vip.163.com",
  whatsapp: "+86 158 8879 2022",
  whatsappDigits: "8615888792022",
};

export function validateInquiry(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Please enter your name.";
  if (!values.email.trim()) errors.email = "Please enter your email.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = "Please enter a valid email.";
  if (!values.message.trim()) errors.message = "Please describe what you need.";
  return errors;
}

export function buildMailto(values) {
  const subject = `ZHEYUE TRADING inquiry: ${values.product || "General request"}`;
  const body = `Name: ${values.name}\nEmail: ${values.email}\nProduct: ${values.product || "Not specified"}\nQuantity: ${values.quantity || "Not specified"}\n\nMessage:\n${values.message}`;
  return `mailto:${encodeURIComponent(contact.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function buildWhatsAppUrl(product = "") {
  return `https://wa.me/${contact.whatsappDigits}?text=${encodeURIComponent(`Hello ZHEYUE TRADING, I would like to inquire about ${product || "your sourcing services"}.`)}`;
}
