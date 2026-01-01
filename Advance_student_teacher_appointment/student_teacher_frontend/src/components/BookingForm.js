import React, { useEffect, useState } from "react";
import axios from "axios";

function BookingForm() {
  const [teachers, setTeachers] = useState([]);
  const [studentName, setStudentName] = useState("");
  const [teacherId, setTeacherId] = useState("");
  const [time, setTime] = useState("");

  useEffect(() => {
    axios.get("http://localhost:5000/api/teachers")
      .then(res => setTeachers(res.data))
      .catch(err => console.log(err));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post("http://localhost:5000/api/bookings", {
      studentName,
      teacherId,
      time
    }).then(res => {
      alert("Booking successful!");
      setStudentName("");
      setTime("");
      setTeacherId("");
    });
  };

  return (
    <div>
      <h2>Book Appointment</h2>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Your Name"
          value={studentName}
          onChange={e => setStudentName(e.target.value)}
          required
        />
        <select value={teacherId} onChange={e => setTeacherId(e.target.value)} required>
          <option value="">Select Teacher</option>
          {teachers.map(t => (
            <option key={t._id} value={t._id}>{t.name} - {t.subject}</option>
          ))}
        </select>
        <input
          type="time"
          value={time}
          onChange={e => setTime(e.target.value)}
          required
        />
        <button type="submit">Book</button>
      </form>
    </div>
  );
}

export default BookingForm;
