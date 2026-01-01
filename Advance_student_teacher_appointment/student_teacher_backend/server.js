const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const teacherRoutes = require("./routes/teacher.routes");
const bookingRoutes = require("./routes/booking.routes");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/student_teacher_booking")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

app.use("/api/teachers", teacherRoutes);
app.use("/api/bookings", bookingRoutes);

app.listen(5000, () => console.log("Backend running on port 5000"));
