import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { submitAPI } from "../api";

function BookingForm({ availableTimes, updateTimes }) {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    date: "",
    time: "",
    diners: 1,
    name: "",
    contact: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });

    if (e.target.name === "date") {
      updateTimes(new Date(e.target.value));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (submitAPI(formData)) {
      navigate("/confirmed");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <label>Date</label>
      <input type="date" name="date" required onChange={handleChange} />

      <label>Time</label>
      <select name="time" required onChange={handleChange}>
        {availableTimes.map((t) => (
          <option key={t}>{t}</option>
        ))}
      </select>

      <label>Diners</label>
      <input type="number" name="diners" min="1" max="10" required onChange={handleChange} />

      <label>Name</label>
      <input type="text" name="name" required onChange={handleChange} />

      <label>Contact</label>
      <input type="text" name="contact" required onChange={handleChange} />

      <button type="submit" className="btn">Reserve</button>
    </form>
  );
}

export default BookingForm;
