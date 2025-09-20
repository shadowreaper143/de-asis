// src/App.jsx
import { useEffect, useMemo, useState } from "react";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
import { SEED_STUDENTS } from "./data/seed";

export default function App() {
  // raw students array (source of truth)
  const [students, setStudents] = useState([]);

  // UI state
  const [query, setQuery] = useState("");
  const [onlyActive, setOnlyActive] = useState(false);
  const [sortBy, setSortBy] = useState("name-asc"); // name-asc | name-desc | year-asc | year-desc
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [editingId, setEditingId] = useState(null);

  // Load seed data with a fake "loading" state
  useEffect(() => {
    setStatus("loading");
    const timer = setTimeout(() => {
      try {
        setStudents(SEED_STUDENTS);
        setStatus("success");
      } catch {
        setStatus("error");
      }
    }, 600);

    return () => clearTimeout(timer);
  }, []);

  // derived data: filtered + sorted
  const visible = useMemo(() => {
    let data = [...students];

    if (query.trim()) {
      const q = query.toLowerCase();
      data = data.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.id.toLowerCase().includes(q) ||
          s.course.toLowerCase().includes(q)
      );
    }

    if (onlyActive) {
      data = data.filter((s) => s.active);
    }

    switch (sortBy) {
      case "name-asc":
        data.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "name-desc":
        data.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case "year-asc":
        data.sort((a, b) => a.year - b.year);
        break;
      case "year-desc":
        data.sort((a, b) => b.year - a.year);
        break;
      default:
        break;
    }

    return data;
  }, [students, query, onlyActive, sortBy]);

  const editingStudent = editingId
    ? students.find((s) => s.id === editingId)
    : null;

  function handleAddOrEdit(student) {
    setStudents((prev) => {
      const exists = prev.some((s) => s.id === student.id);
      if (exists) {
        // edit
        return prev.map((s) => (s.id === student.id ? student : s));
      }
      // add
      return [...prev, student];
    });
    setEditingId(null);
  }

  function handleToggle(id) {
    setStudents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, active: !s.active } : s))
    );
  }

  function handleDelete(id) {
    setStudents((prev) => prev.filter((s) => s.id !== id));
    if (editingId === id) setEditingId(null);
  }

  function handleEdit(id) {
    setEditingId(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resetAll() {
    setQuery("");
    setOnlyActive(false);
    setSortBy("name-asc");
  }

  // Conditional rendering by status
  if (status === "loading") {
    return (
      <div className="container">
        <header>
          <h1>Student Roster Pro</h1>
          <span className="badge">Loading...</span>
        </header>
        <div className="panel">Please wait while we load seed data.</div>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="container">
        <header>
          <h1>Student Roster Pro</h1>
          <span className="badge" style={{ borderColor: "#f71d1d" }}>
            Error
          </span>
        </header>
        <div className="panel">
          <p>Something went wrong while loading data.</p>
          <button onClick={() => window.location.reload()}>Reload</button>
        </div>
      </div>
    );
  }

  // status === success | idle
  return (
    <div className="container">
      <header>
        <h1>Student Roster Pro</h1>
        <div className="row" style={{ alignItems: "center" }}>
          <input
            placeholder="Search name, id, or course…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <label
            style={{ display: "flex", alignItems: "center", gap: ".5rem" }}
          >
            <input
              type="checkbox"
              checked={onlyActive}
              onChange={(e) => setOnlyActive(e.target.checked)}
            />
            Only Active
          </label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="name-asc">Name ↑</option>
            <option value="name-desc">Name ↓</option>
            <option value="year-asc">Year ↑</option>
            <option value="year-desc">Year ↓</option>
          </select>
          <button onClick={resetAll}>Reset</button>
        </div>
      </header>

      <StudentForm
        onSubmit={handleAddOrEdit}
        editingStudent={editingStudent}
        onCancel={() => setEditingId(null)}
      />

      <div className="panel">
        <div className="footer">
          <div>
            Showing <strong>{visible.length}</strong> of{" "}
            <strong>{students.length}</strong> students
          </div>
          <div className="muted">
            {onlyActive ? "Filtering: Active only" : "Filtering: All"}
          </div>
        </div>

        {/* List rendering + empty state */}
        <StudentList
          students={visible}
          onToggle={handleToggle}
          onDelete={handleDelete}
          onEdit={handleEdit}
        />
      </div>
    </div>
  );
}
