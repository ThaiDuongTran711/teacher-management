const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: {
    type: String,
    unique: true
  },
  phoneNumber: String,
  address: String,
  identity: String,
  dob: Date,
  role: {
    type: String,
    enum: ["STUDENT", "TEACHER", "ADMIN"],
    default: "TEACHER"
  },
  isDeleted: {
    type: Boolean,
    default: false
  }
});

module.exports = mongoose.model("User", userSchema);