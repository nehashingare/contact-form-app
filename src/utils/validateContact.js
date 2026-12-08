export function validateContact({ name, email, message }) {
  if (!name.trim() || !email.trim() || !message.trim()) {
    return "Please fill in all the fields before submitting.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    return "Please enter a valid email address.";
  }
  return "";
}
