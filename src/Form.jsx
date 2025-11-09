import { useState } from "react";
import { useNavigate } from "react-router-dom";

function ContactForm() {
  const [status, setStatus] = useState({ msg: "", color: "" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ msg: "", color: "" });
    const f = new FormData(e.target);
    const name = (f.get("name") || "").trim();
    const email = (f.get("email") || "").trim();
    const phone = (f.get("number") || "").trim();
    const message = (f.get("message") || "").trim();

    if (!name || !email || !phone || !message) {
      setStatus({ msg: "Please fill in all fields.", color: "#d64545" });
      return;
    }
    if (!validateEmail(email)) {
      setStatus({ msg: "Please enter a valid email address.", color: "#d64545" });
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("https://vernanbackend.ezlab.in/api/contact-us/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, message }),
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || "Server error");
      }

      const json = await res.json();

      // navigate to /success and pass the returned data
      navigate("/success", { state: json.data || json });
    } catch (err) {
      console.error(err);
      setStatus({ msg: "Submission failed. Try again later.", color: "#8b0000" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="contact-card" onSubmit={handleSubmit} noValidate>
      <label className="field">
        <span className="field-label">Name</span>
        <input name="name" className="input" placeholder="Enter your full name" />
      </label>

      <label className="field">
        <span className="field-label">Email</span>
        <input name="email" type="email" className="input" placeholder="your.email@example.com" />
      </label>

      <label className="field">
        <span className="field-label">Phone</span>
        <input name="number" type="tel" className="input" placeholder="0123456789" />
      </label>

      <label className="field">
        <span className="field-label">Message</span>
        <textarea name="message" className="textarea" placeholder="Tell us what's on your mind..." />
      </label>

      <button type="submit" className="btn" disabled={loading}>
        {loading ? "Submitting..." : "Submit"}
      </button>

      {status.msg && (
        <div className="status" style={{ color: status.color }}>
          {status.msg}
        </div>
      )}
    </form>
  );
}

export default ContactForm;
