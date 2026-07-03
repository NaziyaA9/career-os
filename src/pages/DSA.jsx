import { useEffect, useMemo, useState } from "react";
import "../styles/dsa.css";

export default function DSA() {
  const [title, setTitle] = useState("");
  const [platform, setPlatform] = useState("LeetCode");
  const [difficulty, setDifficulty] = useState("Easy");
  const [topic, setTopic] = useState("Arrays");

  const [search, setSearch] = useState("");
  const [filterDifficulty, setFilterDifficulty] = useState("All");

  const [problems, setProblems] = useState(() => {
    const saved = localStorage.getItem("dsaProblems");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("dsaProblems", JSON.stringify(problems));
  }, [problems]);

  const addProblem = () => {
    if (!title.trim()) return;

    setProblems((prev) => [
      ...prev,
      {
        id: Date.now(),
        title: title.trim(),
        platform,
        difficulty,
        topic,
        solved: true,
        favourite: false,
        revisions: 0,
      },
    ]);

    setTitle("");
    setPlatform("LeetCode");
    setDifficulty("Easy");
    setTopic("Arrays");
  };

  const updateProblem = (id, field, value) => {
    setProblems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  const deleteProblem = (id) => {
    if (window.confirm("Delete this problem?")) {
      setProblems((prev) =>
        prev.filter((item) => item.id !== id)
      );
    }
  };

  const filteredProblems = useMemo(() => {
    return problems.filter((item) => {
      const matchesSearch = item.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesDifficulty =
        filterDifficulty === "All" ||
        item.difficulty === filterDifficulty;

      return matchesSearch && matchesDifficulty;
    });
  }, [problems, search, filterDifficulty]);

  const easy = problems.filter((p) => p.difficulty === "Easy").length;
  const medium = problems.filter((p) => p.difficulty === "Medium").length;
  const hard = problems.filter((p) => p.difficulty === "Hard").length;
  const solved = problems.filter((p) => p.solved).length;

  return (
    <div className="dsa-page">

      <h1>💻 DSA Tracker</h1>

      <div className="stats">

        <div className="stat-box">
          <h2>{problems.length}</h2>
          <p>Total</p>
        </div>

        <div className="stat-box">
          <h2>{solved}</h2>
          <p>Solved</p>
        </div>

        <div className="stat-box">
          <h2>{easy}</h2>
          <p>Easy</p>
        </div>

        <div className="stat-box">
          <h2>{medium}</h2>
          <p>Medium</p>
        </div>

        <div className="stat-box">
          <h2>{hard}</h2>
          <p>Hard</p>
        </div>

      </div>

      <div className="dsa-form">

        <input
          placeholder="Problem Name"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <select
          value={platform}
          onChange={(e) => setPlatform(e.target.value)}
        >
          <option>LeetCode</option>
          <option>GeeksforGeeks</option>
          <option>Codeforces</option>
          <option>CodeChef</option>
        </select>

        <select
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
        >
          <option>Easy</option>
          <option>Medium</option>
          <option>Hard</option>
        </select>

        <select
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
        >
          <option>Arrays</option>
          <option>Strings</option>
          <option>Linked List</option>
          <option>Stack</option>
          <option>Queue</option>
          <option>Trees</option>
          <option>Graphs</option>
          <option>DP</option>
          <option>Greedy</option>
          <option>Binary Search</option>
        </select>

        <button onClick={addProblem}>
          Add Problem
        </button>

      </div>

      <div className="toolbar">

        <input
          placeholder="🔍 Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={filterDifficulty}
          onChange={(e) =>
            setFilterDifficulty(e.target.value)
          }
        >
          <option>All</option>
          <option>Easy</option>
          <option>Medium</option>
          <option>Hard</option>
        </select>

      </div>

      <div className="problem-grid">

        {filteredProblems.length === 0 ? (
          <p>No problems found.</p>
        ) : (
          filteredProblems.map((problem) => (

            <div className="problem-card" key={problem.id}>

              <input
                className="problem-title"
                value={problem.title}
                onChange={(e) =>
                  updateProblem(
                    problem.id,
                    "title",
                    e.target.value
                  )
                }
              />

              <select
                value={problem.platform}
                onChange={(e) =>
                  updateProblem(
                    problem.id,
                    "platform",
                    e.target.value
                  )
                }
              >
                <option>LeetCode</option>
                <option>GeeksforGeeks</option>
                <option>Codeforces</option>
                <option>CodeChef</option>
              </select>

              <select
                value={problem.topic}
                onChange={(e) =>
                  updateProblem(
                    problem.id,
                    "topic",
                    e.target.value
                  )
                }
              >
                <option>Arrays</option>
                <option>Strings</option>
                <option>Linked List</option>
                <option>Stack</option>
                <option>Queue</option>
                <option>Trees</option>
                <option>Graphs</option>
                <option>DP</option>
                <option>Greedy</option>
                <option>Binary Search</option>
              </select>

              <select
                value={problem.difficulty}
                onChange={(e) =>
                  updateProblem(
                    problem.id,
                    "difficulty",
                    e.target.value
                  )
                }
              >
                <option>Easy</option>
                <option>Medium</option>
                <option>Hard</option>
              </select>

              <label>
                <input
                  type="checkbox"
                  checked={problem.solved}
                  onChange={(e) =>
                    updateProblem(
                      problem.id,
                      "solved",
                      e.target.checked
                    )
                  }
                />
                Solved
              </label>

              <button
                onClick={() =>
                  updateProblem(
                    problem.id,
                    "favourite",
                    !problem.favourite
                  )
                }
              >
                {problem.favourite ? "⭐ Favourite" : "☆ Favourite"}
              </button>

              <div className="revision">

                <button
                  onClick={() =>
                    updateProblem(
                      problem.id,
                      "revisions",
                      Math.max(problem.revisions - 1, 0)
                    )
                  }
                >
                  -
                </button>

                <span>
                  Revisions: {problem.revisions}
                </span>

                <button
                  onClick={() =>
                    updateProblem(
                      problem.id,
                      "revisions",
                      problem.revisions + 1
                    )
                  }
                >
                  +
                </button>

              </div>

              <button
                className="delete-btn"
                onClick={() =>
                  deleteProblem(problem.id)
                }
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