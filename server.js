const InterviewNote = require("./models/InterviewNote");
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Company = require("./models/Company");

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/placementDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Root route
app.get("/", (req, res) => {
  res.send("Backend Running");
});

// 👉 GET all companies


app.get("/companies", async (req, res) => {
  try {
    const data = await Company.find().sort({ _id: -1 });
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// 👉 ADD company
app.post("/companies", async (req, res) => {
  try {
    const newCompany = new Company(req.body);
    await newCompany.save();
    res.json(newCompany);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 👉 DELETE company
app.delete("/companies/:id", async (req, res) => {
  try {
    await Company.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 👉 ADD THIS HERE (PUT)
app.put("/companies/:id", async (req, res) => {
  try {
    const updated = await Company.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

//
// GET ALL NOTES
//
app.get("/notes", async (req, res) => {
  try {

    const notes = await InterviewNote.find();

    res.json(notes);

  } catch (error) {

    res.status(500).json({ error: error.message });

  }
});

//
// ADD NOTE
//
app.post("/notes", async (req, res) => {
  try {

    const newNote = new InterviewNote(req.body);

    await newNote.save();

    res.json(newNote);

  } catch (error) {

    res.status(500).json({ error: error.message });

  }
});

//
// DELETE NOTE
//
app.delete("/notes/:id", async (req, res) => {
  try {

    await InterviewNote.findByIdAndDelete(req.params.id);

    res.json({ message: "Deleted" });

  } catch (error) {

    res.status(500).json({ error: error.message });

  }
});


// Start server
app.listen(5000, () => console.log("Server running on port 5000"));