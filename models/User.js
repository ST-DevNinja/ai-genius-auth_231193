const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    unique: true,
    required: true
  },

  password: {
    type: String,
    required: true
  },

  role: {
    type: String,
    enum: ["Admin", "Premium_User", "Free_User"],
    default: "Free_User"
  },

  refreshToken: String
});

module.exports = mongoose.model("User", userSchema);