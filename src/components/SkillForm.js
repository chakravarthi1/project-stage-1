import React, { useState } from "react";
import "./SkillForm.css";  // added external CSS for neat styling

const skillOptions = [
  "Frontend (HTML,CSS)",
  "Backend",
  "DSA",
  "MERN",
  "AI/ML",
  "Cloud",
  "Cybersecurity",
];

function SkillForm({ students, setStudents, currentStudent }) {
  const [selectedSkills, setSelectedSkills] = useState(currentStudent?.skills || []);

  const handleCheckboxChange = (skill) => {
    if (selectedSkills.includes(skill)) {
      setSelectedSkills(selectedSkills.filter((s) => s !== skill));
    } else {
      setSelectedSkills([...selectedSkills, skill]);
    }
  };

  const saveSkills = () => {
    if (students.length === 0) {
      alert("No students registered yet!");
      return;
    }

    const updatedStudents = [...students];
    updatedStudents[updatedStudents.length - 1] = {
      ...updatedStudents[updatedStudents.length - 1],
      skills: selectedSkills,
    };

    setStudents(updatedStudents);
    alert("✅ Skills saved successfully!");
  };

  return (
    <form>
      <h2>Select Your Skills</h2>

      <div className="skills-container">
        {skillOptions.map((skill, i) => (
          <label key={i} className="skill-option">
            <input
              type="checkbox"
              checked={selectedSkills.includes(skill)}
              onChange={() => handleCheckboxChange(skill)}
            />
            <span>{skill}</span>
          </label>
        ))}
      </div>

      <button type="button" onClick={saveSkills} className="save-btn">
        Save Skills
      </button>
    </form>
  );
}

export default SkillForm;
