import React from "react";
import Footer from "../../components/footer/Footer";
import "./Contacts.css";

export default function Contacts() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      "Your message has been successfully sent! We will contact you shortly ✨",
    );
    e.target.reset();
  };

  return (
    <>
      <main className="contacts-page fade-in">
        <div className="container">
          <h2>Contacts</h2>

          <div className="contacts-wrapper">
            <div className="flex-between-col g-1-5">
              <div className="card contact-item">
                <span className="contact-label">Email</span>
                <a href="mailto:info@newsflow.ru">info@newsflow.ru</a>
              </div>

              <div className="card contact-item">
                <span className="contact-label">Phone</span>
                <a href="tel:+74951234567">+7 (495) 123-45-67</a>
              </div>

              <div className="card contact-item">
                <span className="contact-label">Address</span>
                <span>Moscow, 15 Tverskaya Street</span>
              </div>

              <div className="card contact-item">
                <span className="contact-label">Work time</span>
                <span>Mon-Fri: 9:00 – 18:00</span>
              </div>
            </div>

            <div className="card-white contacts-form">
              <div className="form-title">
                We're excited to hear from you and let's start something special
                together. Call us for any inquery
              </div>

              <form onSubmit={handleSubmit}>
                <input
                  type="text"
                  placeholder="Your name"
                  className="form-input"
                  id="contact-name"
                  required
                />
                <input
                  type="email"
                  placeholder="Your email"
                  className="form-input"
                  id="contact-email"
                  required
                />
                <textarea
                  placeholder="Message"
                  className="form-textarea"
                  id="contact-message"
                  rows="4"
                  required
                ></textarea>
                <label className="agreement-label">
                  <input type="checkbox" id="agreement" required />I agree to
                  the processing of personal data
                </label>
                <button
                  type="submit"
                  className="btn btn-ghost br-sm border-bold"
                >
                  Send
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
