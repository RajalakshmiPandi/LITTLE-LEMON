import { useState, useEffect } from "react";
import BookingForm from "./BookingForm";
import { fetchAPI } from "../api";

function BookingPage() {
  const [availableTimes, setAvailableTimes] = useState([]);

  const updateTimes = (date) => {
    setAvailableTimes(fetchAPI(date));
  };

  useEffect(() => {
    updateTimes(new Date());
  }, []);

  return (
    <div className="container">
      <h2>Reserve a Table</h2>
      <BookingForm availableTimes={availableTimes} updateTimes={updateTimes} />
    </div>
  );
}

export default BookingPage;
