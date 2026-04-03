import { useState } from "react";
import "./Contact.css";

const initialForm = {
  name: "",
  email: "",
  message: "",
};

const Contact = () => {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((currentForm) => ({
      ...currentForm,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    setForm(initialForm);
  };

  return (
    <div className="contact-page">
      <section className="contact-form-section">
        <article className="contact-form-card">
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-form-intro">
              <h1>Contact us</h1>
              <p>Send us your details and message.</p>
            </div>

            <div className="contact-field">
              <label htmlFor="name">Your name</label>
              <input
                id="name"
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                required
              />
            </div>

            <div className="contact-field">
              <label htmlFor="email">Email address</label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
              />
            </div>

            <div className="contact-field">
              <label htmlFor="message">Your message</label>
              <textarea
                id="message"
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                required
              />
            </div>

            <button className="contact-submit" type="submit">
              Send message
            </button>

            {submitted && (
              <p className="contact-submit-note">
                Thanks, your message is ready.
              </p>
            )}
          </form>
        </article>
      </section>
    </div>
  );
};

export default Contact;
