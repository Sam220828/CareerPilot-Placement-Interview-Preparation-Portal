const mongoose = require("mongoose");

const companySchema = new mongoose.Schema({
  company: String,
  role: String,
  status: String,
  questions: [
    {
      question: String,
      answer: String
    }
  ]
});

module.exports = mongoose.model("Company", companySchema);