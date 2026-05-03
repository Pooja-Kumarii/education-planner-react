import { useState, useEffect } from "react";

const App = () => {
  // Load subjects from localStorage on first render
  const [subjects, setSubjects] = useState(() => {
    const saved = localStorage.getItem("subjects");
    return saved ? JSON.parse(saved) : [];
  });

  const [subjectName, setSubjectName] = useState("");
  const [studyHours, setStudyHours] = useState(1);

  // Save to localStorage whenever subjects change
  useEffect(() => {
    localStorage.setItem("subjects", JSON.stringify(subjects));
  }, [subjects]);

  // Add a new subject
  const handleAdd = () => {
    if (subjectName.trim() === "") {
      alert("Please enter a subject name!");
      return;
    }
    if (studyHours < 1) {
      alert("Hours must be at least 1!");
      return;
    }

    const newSubject = {
      id: Date.now(),
      name: subjectName.trim(),
      hours: Number(studyHours),
    };

    setSubjects([...subjects, newSubject]);
    setSubjectName("");
    setStudyHours(1);
  };

  // Increase hours
  const increaseHours = (id) => {
    setSubjects(
      subjects.map((s) =>
        s.id === id ? { ...s, hours: s.hours + 1 } : s
      )
    );
  };

  // Decrease hours
  const decreaseHours = (id) => {
    setSubjects(
      subjects.map((s) =>
        s.id === id && s.hours > 1 ? { ...s, hours: s.hours - 1 } : s
      )
    );
  };

  // Delete a subject
  const deleteSubject = (id) => {
    setSubjects(subjects.filter((s) => s.id !== id));
  };

  // Clear all subjects
  const clearAll = () => {
    if (window.confirm("Are you sure you want to clear all subjects?")) {
      setSubjects([]);
    }
  };

  // Total hours
  const totalHours = subjects.reduce((sum, s) => sum + s.hours, 0);

  return (
    <div>
      {/* Header */}
      <div className="header">
        <h1>📚 Education Planner</h1>
        <p>Plan your study schedule and track your hours</p>
      </div>

      <div className="container">
        {/* Add Subject Form */}
        <div className="add-form">
          <h2>Add a Subject</h2>
          <div className="form-row">
            <input
              type="text"
              placeholder="Subject name (e.g. Mathematics)"
              value={subjectName}
              onChange={(e) => setSubjectName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleAdd()}
            />
            <input
              type="number"
              min="1"
              placeholder="Hours"
              value={studyHours}
              onChange={(e) => setStudyHours(e.target.value)}
            />
            <button className="btn-add" onClick={handleAdd}>
              + Add
            </button>
          </div>
        </div>

        {/* Study Schedule */}
        <div className="schedule-section">
          <h2>My Study Schedule</h2>

          {subjects.length === 0 ? (
            <div className="empty-msg">
              No subjects added yet. Add a subject above to get started!
            </div>
          ) : (
            subjects.map((subject) => (
              <div className="subject-card" key={subject.id}>
                {/* Subject name */}
                <div className="subject-info">
                  <span className="subject-name">{subject.name}</span>
                  <span className="subject-label">Study Subject</span>
                </div>

                {/* Hour controls */}
                <div className="subject-controls">
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <button
                        className="btn-control"
                        onClick={() => decreaseHours(subject.id)}
                      >
                        −
                      </button>
                      <div>
                        <div className="hours-display">{subject.hours}</div>
                        <div className="hours-text">hrs/day</div>
                      </div>
                      <button
                        className="btn-control"
                        onClick={() => increaseHours(subject.id)}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <button
                    className="btn-delete"
                    onClick={() => deleteSubject(subject.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))
          )}

          {/* Summary */}
          {subjects.length > 0 && (
            <>
              <div className="summary">
                <span>
                  Total Subjects: <strong>{subjects.length}</strong>
                </span>
                <span>
                  Total Hours/day: <strong>{totalHours} hrs</strong>
                </span>
              </div>
              <button className="btn-clear" onClick={clearAll}>
                Clear All
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
