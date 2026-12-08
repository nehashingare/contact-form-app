import { useState } from "react";
import { validateContact } from "../utils/validateContact";

function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [entry, setEntry] = useState(null);
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    const msg = validateContact({ name, email, message });
    if (msg) {
      setError(msg);
      return;
    }
    setEntry({ name, email, message });
    setError("");
    setName("");
    setEmail("");
    setMessage("");
  };
  return (
    <div className="card">
      <h1>Get In Touch</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Your Name</label>
        <input
          id="name"
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <label htmlFor="email">Your Email</label>
        <input
          id="email"
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <label htmlFor="message">Your Message</label>
        <textarea
          id="message"
          rows="4"
          placeholder="Write your message here"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        ></textarea>

        {error && <p className="error">{error}</p>}

        <button type="submit">Send Message</button>
      </form>

      {entry && (
        <div className="summary">
          <h3>Details You Submitted</h3>
          <p>
            <strong>Name:</strong> {entry.name}
          </p>
          <p>
            <strong>Email:</strong> {entry.email}
          </p>
          <p>
            <strong>Message:</strong> {entry.message}
          </p>
        </div>
      )}
    </div>
  );
}

export default ContactForm;
