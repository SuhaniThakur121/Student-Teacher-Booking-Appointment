const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  studentName: String,
  teacherId: { type: mongoose.Schema.Types.ObjectId, ref: "Teacher" },
  time: String
});

module.exports = mongoose.model("Booking", bookingSchema);
