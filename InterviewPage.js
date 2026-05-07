import React, { useState, useEffect } from "react";
import axios from "axios";
import "./InterviewPage.css";

function InterviewPage() {

  // CATEGORY
  const [category, setCategory] = useState("HR");

  // INPUTS
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  // NOTES
  const [notes, setNotes] = useState([]);

  // FETCH NOTES FROM MONGODB
  useEffect(() => {
    axios.get("http://localhost:5000/notes")
      .then(res => setNotes(res.data || []))
      .catch(err => console.log(err));
  }, []);

  // SAVE NOTE
  const addNote = async () => {

    if (!question || !answer) {
      alert("Fill question and answer");
      return;
    }

    try {

      const res = await axios.post("http://localhost:5000/notes", {
        category,
        question,
        answer
      });

      setNotes([res.data, ...notes]);

      setQuestion("");
      setAnswer("");

    } catch (err) {
      console.log(err);
    }
  };

  // DELETE NOTE
  const deleteNote = async (id) => {

    try {

      await axios.delete(`http://localhost:5000/notes/${id}`);

      setNotes(notes.filter(note => note._id !== id));

    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="interview-container">

      <h1>🚀 Interview Preparation Notes</h1>

      {/* CATEGORY BUTTONS */}
      <div className="category-buttons">

        <button onClick={() => setCategory("HR")}>
          HR Questions
        </button>

        <button onClick={() => setCategory("Technical")}>
          Technical Questions
        </button>

        <button onClick={() => setCategory("Coding")}>
          Coding Questions
        </button>

      </div>

      {/* INPUT SECTION */}
      <div className="input-section">

        <input
          type="text"
          placeholder="Enter Question"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
        />

        <textarea
          placeholder="Enter Answer"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
        ></textarea>

        <button onClick={addNote}>
          Save Question
        </button>

      </div>

      {/* SAVED NOTES */}
      <div className="notes-section">

        <h2>{category} Questions</h2>

        {notes.filter(note => note.category === category).length === 0 ? (

          <p>No questions added yet</p>

        ) : (

          notes
            .filter(note => note.category === category)
            .map((item) => (

              <div className="note-card" key={item._id}>

                <h3>Q: {item.question}</h3>

                <p>
                  <strong>A:</strong> {item.answer}
                </p>

                <button
                  className="delete-btn"
                  onClick={() => deleteNote(item._id)}
                >
                  Delete
                </button>

              </div>

            ))
        )}

      </div>

    </div>
  );
}

export default InterviewPage;