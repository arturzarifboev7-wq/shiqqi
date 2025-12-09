import React, { useState } from "react";

const styles = {
  container: {
    width: "100%",
    maxWidth: "1100px",
    margin: "auto",
    padding: "40px 20px",
    fontFamily: "Arial, sans-serif",
  },
  title: {
    textAlign: "center",
    fontSize: "34px",
    marginBottom: "30px",
  },
  wrapper: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "35px",
  },
  infoTitle: {
    fontSize: "26px",
    marginBottom: "15px",
  },
  infoText: {
    fontSize: "18px",
    marginBottom: "10px",
    color: "#444",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  input: {
    width: "100%",
    padding: "15px",
    borderRadius: "10px",
    border: "1px solid #ddd",
    fontSize: "16px",
  },
  textarea: {
    padding: "15px",
    borderRadius: "10px",
    border: "1px solid #ddd",
    fontSize: "16px",
    height: "120px",
    resize: "none",
  },
  button: {
    padding: "14px",
    background: "#296bff",
    border: "none",
    color: "#fff",
    fontSize: "18px",
    borderRadius: "10px",
    cursor: "pointer",
    transition: "0.3s",
  },
};

const Boglanish = () => {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const sendForm = (e) => {
    e.preventDefault();
    alert("Xabaringiz yuborildi!");
  };

  return (
    <div style={styles.container}>

      <h2 style={styles.title}>Bog‘lanish</h2>

      <div style={styles.wrapper}>

        {/* Aloqa ma'lumotlari */}
        <div>
          <h3 style={styles.infoTitle}>Aloqa ma'lumotlari</h3>
          <p style={styles.infoText}><strong>Telefon:</strong> +998 90 123 45 67</p>
          <p style={styles.infoText}><strong>Email:</strong> info@biznes.uz</p>
          <p style={styles.infoText}><strong>Manzil:</strong> Toshkent shahri</p>
        </div>

        {/* Forma */}
        <form style={styles.form} onSubmit={sendForm}>
          <input
            style={styles.input}
            type="text"
            name="name"
            placeholder="Ismingiz"
            required
            onChange={handleChange}
          />

          <input
            style={styles.input}
            type="text"
            name="phone"
            placeholder="Telefon raqamingiz"
            required
            onChange={handleChange}
          />

          <textarea
            style={styles.textarea}
            name="message"
            placeholder="Xabaringiz..."
            required
            onChange={handleChange}
          ></textarea>

          <button
            style={styles.button}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#1d52c9")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "#296bff")}
          >
            Yuborish
          </button>
        </form>

      </div>
    </div>
  );
};

export default Boglanish;