import { useEffect, useState } from "react";
import "../styles/resume.css";

export default function Resume() {
  const [resume, setResume] = useState({
    resumeName: "",
    github: "",
    linkedin: "",
    portfolio: "",
    notes: "",
    company: "",
    version: "v1",
    type: "Internship",
    updated: new Date().toLocaleDateString(),
  });

  useEffect(() => {
    const saved = localStorage.getItem("resumeData");
    if (saved) setResume(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("resumeData", JSON.stringify(resume));
  }, [resume]);

  const updateField = (field, value) => {
    setResume((prev) => ({
      ...prev,
      [field]: value,
      updated: new Date().toLocaleDateString(),
    }));
  };

  const checklist = [
    {
      text: "GitHub Added",
      done: resume.github.trim() !== "",
    },
    {
      text: "LinkedIn Added",
      done: resume.linkedin.trim() !== "",
    },
    {
      text: "Portfolio Added",
      done: resume.portfolio.trim() !== "",
    },
    {
      text: "Resume Name",
      done: resume.resumeName.trim() !== "",
    },
    {
      text: "Notes Added",
      done: resume.notes.trim() !== "",
    },
  ];

  const completed = checklist.filter((item) => item.done).length;
  const score = Math.round((completed / checklist.length) * 100);

  return (
    <div className="resume-page">
      <h1> Resume Manager</h1>

      <div className="resume-stats">

        <div className="stat-card">
          <h2>{score}%</h2>
          <p>Resume Score</p>
        </div>

        <div className="stat-card">
          <h2>{resume.updated}</h2>
          <p>Last Updated</p>
        </div>

        <div className="stat-card">
          <h2>{resume.type}</h2>
          <p>Resume Type</p>
        </div>

      </div>

      <div className="resume-card">

        <label>Resume File Name</label>
        <input
          value={resume.resumeName}
          onChange={(e) => updateField("resumeName", e.target.value)}
          placeholder="Resume_v1.pdf"
        />

        <label>Resume Version</label>
        <select
          value={resume.version}
          onChange={(e) => updateField("version", e.target.value)}
        >
          <option>v1</option>
          <option>v2</option>
          <option>v3</option>
          <option>Final</option>
        </select>

        <label>Resume Type</label>
        <select
          value={resume.type}
          onChange={(e) => updateField("type", e.target.value)}
        >
          <option>Internship</option>
          <option>SDE</option>
          <option>AI/ML</option>
          <option>Full Stack</option>
        </select>

        <label>Target Company</label>
        <input
          value={resume.company}
          onChange={(e) => updateField("company", e.target.value)}
          placeholder="Google"
        />

        <label>GitHub</label>
        <input
          value={resume.github}
          onChange={(e) => updateField("github", e.target.value)}
          placeholder="https://github.com/..."
        />

        <label>LinkedIn</label>
        <input
          value={resume.linkedin}
          onChange={(e) => updateField("linkedin", e.target.value)}
          placeholder="https://linkedin.com/in/..."
        />

        <label>Portfolio</label>
        <input
          value={resume.portfolio}
          onChange={(e) => updateField("portfolio", e.target.value)}
          placeholder="https://portfolio.com"
        />

        <label>Notes</label>
        <textarea
          rows="5"
          value={resume.notes}
          onChange={(e) => updateField("notes", e.target.value)}
          placeholder="Things to improve..."
        />
      </div>

      <div className="resume-preview">
        <h2>👀 Resume Preview</h2>

        <p><strong>Name:</strong> {resume.resumeName || "-"}</p>
        <p><strong>Version:</strong> {resume.version}</p>
        <p><strong>Type:</strong> {resume.type}</p>
        <p><strong>Company:</strong> {resume.company || "-"}</p>
        <p><strong>GitHub:</strong> {resume.github || "-"}</p>
        <p><strong>LinkedIn:</strong> {resume.linkedin || "-"}</p>
        <p><strong>Portfolio:</strong> {resume.portfolio || "-"}</p>
      </div>

      <div className="checklist">
        <h2> Resume Checklist</h2>

        {checklist.map((item) => (
          <p key={item.text}>
            {item.done ? "🟢" : "⚪"} {item.text}
          </p>
        ))}
      </div>
    </div>
  );
}