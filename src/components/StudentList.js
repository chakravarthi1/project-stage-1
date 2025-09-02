import React from "react";

function StudentList({ students }) {
  return (
    <div>
      <h2>All Students</h2>
      <ul>
        {students.map((s, i) => (
          <li key={i}>{s.name} ({s.department}, {s.year}) - Skills: {s.skills.join(", ")}</li>
        ))}
      </ul>
    </div>
  );
}

export default StudentList;
