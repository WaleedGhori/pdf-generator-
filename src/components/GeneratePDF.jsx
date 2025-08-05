import { useState } from "react";
import axios from "axios";
import styles from "../style/Form.module.css";

const GeneratePDF = () => {
  const [form, setForm] = useState({
    fullName: "",
    address: "",
    date: "",
    price: "",
  });
  const [pdfUrl, setPdfUrl] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "https://pdf-generator-backend-gold.vercel.app/api/generate-document",
        form,
        { responseType: "blob" }
      );

      const blob = new Blob([response.data], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "Property_Document.pdf");
      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error(err);
      alert("Failed to generate document.");
    }
  };

  return (
    <>
      <div className={styles.container}>
        <h2 className={styles.title}>🏠 Property Document Generator</h2>
        <form onSubmit={handleSubmit} className={styles.form}>
          <label className={styles.label}>Full Name</label>
          <input
            className={styles.input}
            name="fullName"
            onChange={handleChange}
            value={form.fullName}
            placeholder="e.g., John Doe"
            required
          />

          <label className={styles.label}>Address</label>
          <input
            className={styles.input}
            name="address"
            onChange={handleChange}
            value={form.address}
            placeholder="e.g., 123 Main Street"
            required
          />

          <label className={styles.label}>Date</label>
          <input
            className={styles.input}
            type="date"
            name="date"
            onChange={handleChange}
            value={form.date}
            required
          />

          <label className={styles.label}>Price ($)</label>
          <input
            className={styles.input}
            type="number"
            name="price"
            onChange={handleChange}
            value={form.price}
            placeholder="e.g., 100000"
            required
          />

          <button type="submit" className={styles.button}>
            Generate PDF
          </button>
        </form>

        {pdfUrl && (
          <div style={{ marginTop: 20 }}>
            <a
              href={pdfUrl}
              download
              target="_blank"
              rel="noopener noreferrer"
              className={styles.link}
            >
              📄 Download Your Document
            </a>
          </div>
        )}
      </div>
    </>
  );
};

export default GeneratePDF;
