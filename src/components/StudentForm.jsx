import { useEffect, useState } from "react";

const INITIAL = {
  id: "",
  name: "",
  course: "BSCS",
  year: 1,
  active: true,
};

export default function StudentForm({ onSubmit, editingStudent, onCancel }) {
  const [form, setForm] = useState(INITIAL);
  const [error, setError] = useState("");

  // If editing, populate the form; if not, reset
  useEffect(() => {
    if (editingStudent) {
      setForm(editingStudent);
    } else {
      setForm(INITIAL);
      setError("");
    }
  }, [editingStudent]);

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    // Basic validation
    if (!form.id.trim()) return setError("Student ID is required.");
    if (!form.name.trim()) return setError("Name is required.");
    if (String(form.year).trim() === "" || Number.isNaN(Number(form.year))) {
      return setError("Year must be a number.");
    }

    setError("");
    onSubmit({
      ...form,
      year: Number(form.year),
    });

    // Reset form only if we were adding, not editing
    if (!editingStudent) setForm(INITIAL);
  }

  return (
    <form className="panel" onSubmit={handleSubmit}>
      <h2 style={{ marginTop: 0 }}>
        {editingStudent ? "Edit Student" : "Add Student"}
      </h2>

      {error && (
        <div
          className="panel"
          style={{
            borderColor: "#7f1d1d",
            background: "#180f0f",
            marginBottom: "0.75rem",
          }}
        >
          <strong style={{ color: "#ef4444" }}>Error:</strong> {error}
        </div>
      )}

      <div className="row">
        <div style={{ flex: "1 1 220px" }}>
          <label htmlFor="id">Student ID</label>
          <br />
          <input
            id="id"
            placeholder="e.g. s-1004"
            value={form.id}
            onChange={(e) => update("id", e.target.value)}
          />
        </div>

        <div style={{ flex: "2 1 320px" }}>
          <label htmlFor="name">Full Name</label>
          <br />
          <input
            id="name"
            placeholder="e.g. Alex Rivera"
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
          />
        </div>
      </div>

      <div className="row" style={{ marginTop: ".75rem" }}>
        <div>
          <label htmlFor="course">Course</label>
          <br />
          <select
            id="course"
            value={form.course}
            onChange={(e) => update("course", e.target.value)}
          >
            <option value="BSCS">BSCS</option>
            <option value="IT">IT</option>
            <option value="IS">IS</option>
          </select>
        </div>

        <div>
          <label htmlFor="year">Year Level</label>
          <br />
          <input
            id="year"
            type="number"
            min="1"
            max="5"
            value={form.year}
            onChange={(e) => update("year", e.target.value)}
          />
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: ".5rem" }}>
          <label htmlFor="active" className="muted">
            Active?
          </label>
          <input
            id="active"
            type="checkbox"
            checked={form.active}
            onChange={(e) => update("active", e.target.checked)}
          />
        </div>
      </div>

      <div className="footer">
        <div />
        <div style={{ display: "flex", gap: ".5rem" }}>
          {editingStudent && (
            <button type="button" onClick={onCancel}>
              Cancel
            </button>
          )}
          <button className="primary" type="submit">
            {editingStudent ? "Save Changes" : "Add Student"}
          </button>
        </div>
      </div>
    </form>
  );
}
