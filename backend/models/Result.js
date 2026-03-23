const mongoose = require("mongoose");

const resultSchema = new mongoose.Schema({
  userId: String,
  question: String,
  answer: String,
  feedback: String,
  score: Number,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Result", resultSchema);