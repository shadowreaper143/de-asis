import StudentItem from "./StudentItem";

export default function StudentList({ students, onToggle, onDelete, onEdit }) {
  if (students.length === 0) {
    return <p className="muted">No students match your filters.</p>;
  }

  return (
    <div className="list">
      {students.map((stu) => (
        <StudentItem
          key={stu.id} // ✅ stable key
          student={stu}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
}
