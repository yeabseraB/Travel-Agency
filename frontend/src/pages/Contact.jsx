import { useState } from "react";
import Footer from "../components/Footer";
import Header from "../components/Header";


function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    destination: "",
    date: "",
    message: "",
  });

const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const res = await fetch("http://localhost:5000/api/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    });
    const data = await res.json();
    if (data.success) {
      alert("Booking submitted successfully!");
      setFormData({
        name: "", email: "", phone: "", destination: "", date: "", message: ""
      });
    }
  } catch (err) {
    alert("Failed to submit booking. Try again.");
    console.error(err);
  }
};

  return (
    <>
      <Header />
      <section className="contact-section">
        <h2>Book Your Trip</h2>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label>Full Name</label>
          <input
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label>Email</label>
          <input
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label>Phone</label>
          <input
            name="phone"
            type="tel"
            value={formData.phone}
            onChange={handleChange}
          />

          <label>Destination</label>
          <select
            name="destination"
            value={formData.destination}
            onChange={handleChange}
            required
          >
            <option value="">Select Destination</option>
            <option>Lalibela</option>
            <option>Danakil</option>
            <option>Bale</option>
            <option>Gondar</option>
          </select>

          <label>Travel Date</label>
          <input
            name="date"
            type="date"
            value={formData.date}
            onChange={handleChange}
            required
          />

          <label>Message</label>
          <textarea
            name="message"
            rows="4"
            value={formData.message}
            onChange={handleChange}
          />

          <button type="submit" className="btn-submit">
            Submit Booking
          </button>
        </form>
      </section>

      <Footer />
    </>
  );
}

export default Contact;

