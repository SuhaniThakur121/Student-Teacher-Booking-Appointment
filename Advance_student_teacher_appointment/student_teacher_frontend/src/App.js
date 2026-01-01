import React from "react";
import TeacherList from ".components/TeacherList";
import BookingForm from ".components/BookingForm";
import BookingList from ".components/BookingList";

function App() {
  return (
    <div>
      <h1>Student-Teacher Booking</h1>
      <TeacherList />
      <BookingForm />
      <BookingList />
    </div>
  );
}

export default App;
