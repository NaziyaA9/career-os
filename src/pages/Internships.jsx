import { useEffect, useState } from "react";
import "../styles/internship.css";

export default function Internships() {
  // Form state
  const [company, setCompany] = useState("");
  const [status, setStatus] = useState("Applied");

  // Internship list (loaded from LocalStorage)
  const [list, setList] = useState(() => {
    const saved = localStorage.getItem("internships");
    return saved ? JSON.parse(saved) : [];
  });

  // Save to LocalStorage whenever list changes
  useEffect(() => {
    localStorage.setItem("internships", JSON.stringify(list));
  }, [list]);

  // Add internship
  function addInternship() {
    if (!company.trim()) return;

    const newItem = {
      id: Date.now(),
      company: company.trim(),
      status,
    };

    setList((prevList) => [...prevList, newItem]);

    // Clear input
    setCompany("");
    setStatus("Applied");
  }

  // Delete internship
  function deleteItem(id) {
    setList((prevList) =>
      prevList.filter((item) => item.id !== id)
    );
  }

  return (
    <div className="internship">

      <h1>Internship Tracker 💼</h1>
      <p>Track all your internship applications in one place.</p>

      {/* Form */}
      <div className="form">

        <input
          type="text"
          placeholder="Enter company name"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option>Applied</option>
          <option>Online Assessment</option>
          <option>Interview</option>
          <option>Offer</option>
          <option>Rejected</option>
        </select>

        <button onClick={addInternship}>
          Add Internship
        </button>

      </div>

      {/* Empty State */}
      {list.length === 0 ? (
        <p className="empty">
          No internship applications yet.
        </p>
      ) : (
        <div className="list">

          {list.map((item) => (
            <div key={item.id} className="card">

              <h3>{item.company}</h3>

              <p>
                <strong>Status:</strong> {item.status}
              </p>

              <button
                className="delete-btn"
                onClick={() => deleteItem(item.id)}
              >
                Delete
              </button>

            </div>
          ))}

        </div>
      )}

    </div>
  );
}