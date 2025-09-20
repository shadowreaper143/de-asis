export default function StudentItem({ student, onToggle, onDelete, onEdit }) {
  return (
    <div className="item">
      <div>
        <h3>
          {student.name}{" "}
          {student.active ? (
            <span className="badge">Active</span>
          ) : (
            <span className="badge">Inactive</span>
          )}
        </h3>
        <p>
          ID: {student.id} • {student.course} • Year {student.year}
        </p>
      </div>

      <div className="tools">
        <button className="primary" onClick={() => onToggle(student.id)}>
          {student.active ? "Set Inactive" : "Set Active"}
        </button>
        <button onClick={() => onEdit(student.id)}>Edit</button>
        <button className="danger" onClick={() => onDelete(student.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}
