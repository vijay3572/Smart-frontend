import React, { useState } from "react";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaHeadset,
  FaPaperPlane,
} from "react-icons/fa";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const sendMessage = async () => {
    try {
      await fetch("http://127.0.0.1:8000/api/contact/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      alert("Message sent successfully!");

      setForm({
        name: "",
        email: "",
        message: "",
      });
    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    }
  };

  return (
    <div style={styles.page}>
      {/* LEFT SIDE */}
      <div style={styles.leftSection}>
        <div style={styles.badge}>
          <FaHeadset />
          24/7 Customer Support
        </div>

        <h1 style={styles.title}>
          Contact <span style={{ color: "#2874f0" }}>TechVibe</span>
        </h1>

        <p style={styles.subtitle}>
          Have questions about products, orders or delivery?
          Our support team is always ready to help you.
        </p>

        {/* INFO CARDS */}
        <div style={styles.infoContainer}>
          <div style={styles.infoCard}>
            <div style={styles.iconBox}>
              <FaEnvelope />
            </div>

            <div>
              <h3 style={styles.infoTitle}>Email</h3>
              <p style={styles.infoText}>
                support@techvibe.com
              </p>
            </div>
          </div>

          <div style={styles.infoCard}>
            <div style={styles.iconBox}>
              <FaPhoneAlt />
            </div>

            <div>
              <h3 style={styles.infoTitle}>Phone</h3>
              <p style={styles.infoText}>
                +91 6381574367
              </p>
            </div>
          </div>

          <div style={styles.infoCard}>
            <div style={styles.iconBox}>
              <FaMapMarkerAlt />
            </div>

            <div>
              <h3 style={styles.infoTitle}>Location</h3>
              <p style={styles.infoText}>
                Chennai, Tamil Nadu
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div style={styles.formCard}>
        <h2 style={styles.formTitle}>
          Send us a Message
        </h2>

        <p style={styles.formSub}>
          We’ll get back to you within 24 hours.
        </p>

        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={handleChange}
          style={styles.input}
        />

        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={form.email}
          onChange={handleChange}
          style={styles.input}
        />

        <textarea
          name="message"
          placeholder="Write your message..."
          value={form.message}
          onChange={handleChange}
          style={styles.textarea}
        />

        <button
          style={styles.button}
          onClick={sendMessage}
        >
          <FaPaperPlane />
          Send Message
        </button>
      </div>
    </div>
  );
};

export default Contact;

const styles = {
  page: {
    width: "100%",
    minHeight: "100vh",
    background: "#f5f7fb",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "120px 80px 40px",
    boxSizing: "border-box",
    gap: "60px",
    overflow: "hidden",
  },

  // LEFT
  leftSection: {
    flex: 1,
  },

  badge: {
    display: "inline-flex",
    alignItems: "center",
    gap: "10px",
    background: "#eaf2ff",
    color: "#2874f0",
    padding: "12px 22px",
    borderRadius: "999px",
    fontWeight: "700",
    fontSize: "15px",
    marginBottom: "28px",
  },

  title: {
    fontSize: "56px",
    fontWeight: "800",
    color: "#111827",
    margin: "0 0 18px 0",
    lineHeight: "65px",
    fontFamily: "Poppins, sans-serif",
  },

  subtitle: {
    fontSize: "18px",
    color: "#6b7280",
    lineHeight: "32px",
    maxWidth: "580px",
    marginBottom: "40px",
  },

  // INFO CARDS
  infoContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
    maxWidth: "520px",
  },

  infoCard: {
    background: "#fff",
    borderRadius: "20px",
    padding: "22px",
    display: "flex",
    alignItems: "center",
    gap: "18px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.06)",
  },

  iconBox: {
    width: "58px",
    height: "58px",
    borderRadius: "16px",
    background: "#2874f0",
    color: "#fff",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "22px",
  },

  infoTitle: {
    margin: 0,
    fontSize: "18px",
    color: "#111827",
    fontWeight: "700",
  },

  infoText: {
    marginTop: "5px",
    color: "#6b7280",
    fontSize: "15px",
  },

  // FORM
  formCard: {
    width: "460px",
    background: "#fff",
    borderRadius: "28px",
    padding: "40px",
    boxShadow: "0 20px 45px rgba(0,0,0,0.08)",
  },

  formTitle: {
    margin: 0,
    fontSize: "34px",
    fontWeight: "800",
    color: "#111827",
  },

  formSub: {
    marginTop: "10px",
    marginBottom: "28px",
    color: "#6b7280",
    fontSize: "15px",
  },

  input: {
    width: "100%",
    height: "58px",
    borderRadius: "14px",
    border: "1px solid #dbe1ea",
    background: "#f8fafc",
    padding: "0 18px",
    fontSize: "15px",
    outline: "none",
    marginBottom: "18px",
    boxSizing: "border-box",
  },

  textarea: {
    width: "100%",
    height: "140px",
    borderRadius: "14px",
    border: "1px solid #dbe1ea",
    background: "#f8fafc",
    padding: "18px",
    fontSize: "15px",
    outline: "none",
    resize: "none",
    marginBottom: "22px",
    boxSizing: "border-box",
    fontFamily: "inherit",
  },

  button: {
    width: "100%",
    height: "58px",
    border: "none",
    borderRadius: "14px",
    background: "#2874f0",
    color: "#fff",
    fontSize: "16px",
    fontWeight: "700",
    cursor: "pointer",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "10px",
    boxShadow: "0 10px 20px rgba(40,116,240,0.3)",
  },
};