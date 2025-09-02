import React, { useState } from "react";

function FilterBar({ students }) {
  const [filter, setFilter] = useState("");

  const filtered = filter
    ? students.filter((s) => s.skills.includes(filter))
    : students;

  return (
    <div>
      <h3>Filter Students</h3>
      <select onChange={(e) => setFilter(e.target.value)}>
        <option value="">All</option>
        <option value="Frontend (HTML,CSS)">Frontend</option>
        <option value="Backend">Backend</option>
        <option value="DSA">DSA</option>
        <option value="MERN">MERN</option>
        <option value="AI/ML">AI/ML</option>
        <option value="Cloud">Cloud</option>
        <option value="Cybersecurity">Cybersecurity</option>
      </select>

      <div style={{ marginTop: "20px", textAlign: "left" }}>
        {filtered.map((s, i) => (
          <div
            key={i}
            style={{
              marginBottom: "15px",
              padding: "10px",
              border: "1px solid #ccc",
              borderRadius: "8px",
              background: "#f9f9f9",
            }}
          >
            <p><strong>Name:</strong> {s.name}</p>
            <p><strong>Email:</strong> {s.email}</p>
            <p><strong>Department:</strong> {s.department}</p>
            <p><strong>Year:</strong> {s.year}</p>
            <p><strong>Phone:</strong> {s.phone}</p>
            <p><strong>Skills:</strong> {s.skills.join(", ")}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FilterBar;
