import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function DashboardApp() {
  const [companies, setCompanies] = useState([]);
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [search, setSearch] = useState("");

  // separate QA inputs per company
  const [qaInputs, setQaInputs] = useState({});

  // FETCH
  useEffect(() => {
    axios.get("http://localhost:5000/companies")
      .then(res => setCompanies(res.data || []))
      .catch(err => console.log(err));
  }, []);

  // ADD COMPANY
  const addCompany = async () => {
    if (!company || !role) return alert("Fill all fields");

    const res = await axios.post("http://localhost:5000/companies", {
      company,
      role,
      status: "Applied",
      questions: []
    });

    setCompanies([res.data, ...companies]);
    setCompany("");
    setRole("");
  };

  // DELETE
  const deleteCompany = async (id) => {
    await axios.delete(`http://localhost:5000/companies/${id}`);
    setCompanies(companies.filter(c => c?._id !== id));
  };

  // STATUS UPDATE
  const updateStatus = async (id, status) => {
    const res = await axios.put(`http://localhost:5000/companies/${id}`, {
      status
    });

    setCompanies(companies.map(c => c?._id === id ? res.data : c));
  };

  // ADD Q&A
  const addQA = async (id) => {
    const data = qaInputs[id];
    if (!data?.question || !data?.answer) return;

    const companyData = companies.find(c => c?._id === id);
    if (!companyData) return;

    const updatedQA = [
      ...(companyData.questions || []),
      {
        question: data.question,
        answer: data.answer
      }
    ];

    const res = await axios.put(`http://localhost:5000/companies/${id}`, {
      questions: updatedQA
    });

    setCompanies(companies.map(c => c?._id === id ? res.data : c));

    // clear only this company inputs
    setQaInputs({
      ...qaInputs,
      [id]: { question: "", answer: "" }
    });
  };

  return (
    <div className="container">

      <h1>🚀 CareerPilot</h1>

      {/* SEARCH */}
      <input
        className="search"
        placeholder="Search company..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* FORM */}
      <div className="form">
        <input
          placeholder="Company"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />

        <input
          placeholder="Role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        />

        <button onClick={addCompany}>Add</button>
      </div>

      {/* LIST */}
      {companies
        .filter(c =>
          c?.company?.toLowerCase().includes(search.toLowerCase())
        )
        .map(c => (
          <div className="card" key={c._id}>

            <h3>{c.company}</h3>
            <p>{c.role}</p>

            {/* STATUS */}
            <span className={`status ${c.status?.toLowerCase()}`}>
              {c.status}
            </span>

            <div className="statusBtns">
              <button onClick={() => updateStatus(c._id, "Applied")}>Applied</button>
              <button onClick={() => updateStatus(c._id, "Interview")}>Interview</button>
              <button onClick={() => updateStatus(c._id, "Rejected")}>Rejected</button>
            </div>

            <button className="delete" onClick={() => deleteCompany(c._id)}>
              ❌
            </button>

            {/* Q&A SECTION */}
            <div className="qaBox">

              <input
                placeholder="Question"
                value={qaInputs[c._id]?.question || ""}
                onChange={(e) =>
                  setQaInputs({
                    ...qaInputs,
                    [c._id]: {
                      ...qaInputs[c._id],
                      question: e.target.value
                    }
                  })
                }
              />

              <input
                placeholder="Answer"
                value={qaInputs[c._id]?.answer || ""}
                onChange={(e) =>
                  setQaInputs({
                    ...qaInputs,
                    [c._id]: {
                      ...qaInputs[c._id],
                      answer: e.target.value
                    }
                  })
                }
              />

              <button onClick={() => addQA(c._id)}>
                Add Q&A
              </button>

              <ul>
                {c.questions?.map((qa, i) => (
                  <li key={i}>
                    <b>Q:</b> {qa.question} <br />
                    <b>A:</b> {qa.answer}
                  </li>
                ))}
              </ul>

            </div>

          </div>
        ))}
    </div>
  );
}

export default DashboardApp;