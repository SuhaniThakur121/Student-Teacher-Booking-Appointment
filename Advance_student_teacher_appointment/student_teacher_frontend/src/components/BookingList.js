import React, { useEffect, useState } from "react";
import axios from "axios";

function BookingList() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/bookings")
      .then(res => setBookings(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div>
      <h2>All Bookings</h2>
      <ul>
        {bookings.map(b => (
          <li key={b._id}>
            {b.studentName} booked {b.teacherId?.name} at {b.time}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default BookingList;
