import React, { useState } from "react";
import "./App.css";
import Login from "./components/Login";
import Register from "./components/Register";
import SkillForm from "./components/SkillForm";
import StudentList from "./components/StudentList";
import FilterBar from "./components/FilterBar";

function App() {
  const [students, setStudents] = useState([]);
  const [loggedIn, setLoggedIn] = useState(false);
  const [activePage, setActivePage] = useState("login");
  const [currentStudent, setCurrentStudent] = useState(null);

  const addStudent = (student) => {
    setStudents([...students, student]);
    setCurrentStudent(student); 
    setActivePage("skillform");
    setLoggedIn(true);
  };

  return (
    <div className="App">
      <h1>CollabSphere</h1>

      {activePage === "login" && (
        <Login
          onLogin={() => {
            setLoggedIn(true);
            setActivePage("skillform");
          }}
          goRegister={() => setActivePage("register")}
        />
      )}

      {activePage === "register" && (
        <Register onRegister={addStudent} />
      )}

      {loggedIn && activePage === "skillform" && (
        <SkillForm
          students={students}
          setStudents={setStudents}
          currentStudent={currentStudent}
        />
      )}

      {loggedIn && activePage === "students" && (
        <>
          <FilterBar students={students} />
          <StudentList students={students} />
        </>
      )}

      {loggedIn && (
        <div className="nav">
          <button onClick={() => setActivePage("skillform")}>
            Add Skills
          </button>
          <button onClick={() => setActivePage("students")}>
            Find Students
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
