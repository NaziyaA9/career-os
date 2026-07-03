import { useEffect, useMemo, useState } from "react";
import "../styles/skills.css";

export default function Skills() {
  const [skill, setSkill] = useState("");
  const [category, setCategory] = useState("Frontend");
  const [progress, setProgress] = useState(50);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [skills, setSkills] = useState(() => {
    const saved = localStorage.getItem("skills");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("skills", JSON.stringify(skills));
  }, [skills]);

  const addSkill = () => {
    if (!skill.trim()) return;

    const newSkill = {
      id: Date.now(),
      name: skill.trim(),
      category,
      progress: Number(progress),
    };

    setSkills((prev) => [...prev, newSkill]);

    setSkill("");
    setCategory("Frontend");
    setProgress(50);
  };

  const updateSkill = (id, field, value) => {
    setSkills((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  const deleteSkill = (id) => {
    if (window.confirm("Delete this skill?")) {
      setSkills((prev) => prev.filter((item) => item.id !== id));
    }
  };

  const getLevel = (progress) => {
    if (progress < 25) return "Beginner";
    if (progress < 50) return "Intermediate";
    if (progress < 80) return "Advanced";
    return "Expert";
  };

  const filteredSkills = useMemo(() => {
    return skills.filter((item) => {
      const matchesSearch = item.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        filter === "All" || item.category === filter;

      return matchesSearch && matchesCategory;
    });
  }, [skills, search, filter]);

  const averageProgress =
    skills.length > 0
      ? Math.round(
          skills.reduce((sum, skill) => sum + skill.progress, 0) /
            skills.length
        )
      : 0;

  const expertSkills = skills.filter(
    (skill) => skill.progress >= 80
  ).length;

  return (
    <div className="skills-page">
      <h1>🚀 Skills Tracker</h1>

      <div className="stats-container">
        <div className="stat-card">
          <h2>{skills.length}</h2>
          <p>Total Skills</p>
        </div>

        <div className="stat-card">
          <h2>{averageProgress}%</h2>
          <p>Average Progress</p>
        </div>

        <div className="stat-card">
          <h2>{expertSkills}</h2>
          <p>Expert Skills</p>
        </div>
      </div>

      <div className="skills-form">
        <input
          type="text"
          placeholder="Enter Skill..."
          value={skill}
          onChange={(e) => setSkill(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option>Frontend</option>
          <option>Backend</option>
          <option>Programming</option>
          <option>AI / ML</option>
          <option>Database</option>
          <option>Cloud</option>
        </select>

        <div className="slider-box">
          <input
            type="range"
            min="0"
            max="100"
            value={progress}
            onChange={(e) => setProgress(Number(e.target.value))}
          />
          <span>{progress}%</span>
        </div>

        <button onClick={addSkill}>Add Skill</button>
      </div>

      <div className="toolbar">
        <input
          type="text"
          placeholder="🔍 Search skills..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option>All</option>
          <option>Frontend</option>
          <option>Backend</option>
          <option>Programming</option>
          <option>AI / ML</option>
          <option>Database</option>
          <option>Cloud</option>
        </select>
      </div>

      <div className="skills-grid">
        {filteredSkills.length === 0 ? (
          <p className="empty">No skills found.</p>
        ) : (
          filteredSkills.map((item) => (
            <div className="skill-card" key={item.id}>
              <input
                className="skill-name"
                value={item.name}
                onChange={(e) =>
                  updateSkill(item.id, "name", e.target.value)
                }
              />

              <span
                className={`badge ${getLevel(item.progress).toLowerCase()}`}
              >
                {getLevel(item.progress)}
              </span>

              <select
                value={item.category}
                onChange={(e) =>
                  updateSkill(item.id, "category", e.target.value)
                }
              >
                <option>Frontend</option>
                <option>Backend</option>
                <option>Programming</option>
                <option>AI / ML</option>
                <option>Database</option>
                <option>Cloud</option>
              </select>
                            <div className="slider-box">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={item.progress}
                  onChange={(e) =>
                    updateSkill(
                      item.id,
                      "progress",
                      Number(e.target.value)
                    )
                  }
                />

                <span>{item.progress}%</span>
              </div>

              <div className="progress">
                <div
                  className="progress-fill"
                  style={{ width: `${item.progress}%` }}
                ></div>
              </div>

              <button
                className="delete"
                onClick={() => deleteSkill(item.id)}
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