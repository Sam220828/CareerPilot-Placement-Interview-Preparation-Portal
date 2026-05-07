const mongoose = require("mongoose");

const interviewNoteSchema = new mongoose.Schema({
  category: String,
  question: String,
  answer: String
});

module.exports = mongoose.model("InterviewNote", interviewNoteSchema);