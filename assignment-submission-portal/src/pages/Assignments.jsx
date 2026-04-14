import { useEffect, useState } from "react";

const defaultAssignments = [
  { id: 1, name: "Assignment 1 - React Basics", status: "Pending", fileName: "", submittedOn: "" },
  { id: 2, name: "Assignment 2 - JSX and Components", status: "Pending", fileName: "", submittedOn: "" },
  { id: 3, name: "Assignment 3 - Props and State", status: "Pending", fileName: "", submittedOn: "" },
  { id: 4, name: "Assignment 4 - Event Handling", status: "Pending", fileName: "", submittedOn: "" },
  { id: 5, name: "Assignment 5 - Forms in React", status: "Pending", fileName: "", submittedOn: "" },
  { id: 6, name: "Assignment 6 - useEffect Hook", status: "Pending", fileName: "", submittedOn: "" },
  { id: 7, name: "Assignment 7 - React Router", status: "Pending", fileName: "", submittedOn: "" },
  { id: 8, name: "Assignment 8 - API Integration", status: "Pending", fileName: "", submittedOn: "" },
  { id: 9, name: "Assignment 9 - Local Storage", status: "Pending", fileName: "", submittedOn: "" },
  { id: 10, name: "Assignment 10 - Mini Project", status: "Pending", fileName: "", submittedOn: "" },
];

function Assignments() {
  const [assignments, setAssignments] = useState([]);
  const [selectedFiles, setSelectedFiles] = useState({});

  useEffect(() => {
    const savedAssignments = localStorage.getItem("assignments");
    if (savedAssignments) {
      setAssignments(JSON.parse(savedAssignments));
    } else {
      localStorage.setItem("assignments", JSON.stringify(defaultAssignments));
      setAssignments(defaultAssignments);
    }
  }, []);

  const handleFileChange = (id, file) => {
    setSelectedFiles((prev) => ({
      ...prev,
      [id]: file,
    }));
  };

  const handleSubmit = (id) => {
    const file = selectedFiles[id];

    if (!file) {
      alert("Please choose a file first.");
      return;
    }

    const updatedAssignments = assignments.map((assignment) =>
      assignment.id === id
        ? {
            ...assignment,
            status: "Submitted",
            fileName: file.name,
            submittedOn: new Date().toLocaleDateString(),
          }
        : assignment
    );

    setAssignments(updatedAssignments);
    localStorage.setItem("assignments", JSON.stringify(updatedAssignments));

    setSelectedFiles((prev) => ({
      ...prev,
      [id]: null,
    }));

    alert("Assignment submitted successfully!");
  };

  return (
    <div className="assignments-page">
      <div className="page-header">
        <h1>Assignments Portal</h1>
        <p>Upload and submit your assignments easily</p>
      </div>

      <div className="assignment-grid">
        {assignments.map((assignment) => (
          <div className="assignment-card" key={assignment.id}>
            <div className="assignment-top">
              <h3>{assignment.name}</h3>
              <span
                className={
                  assignment.status === "Submitted"
                    ? "status-badge submitted"
                    : "status-badge pending"
                }
              >
                {assignment.status}
              </span>
            </div>

            <div className="assignment-info">
              <p>
                <strong>Uploaded File:</strong>{" "}
                {assignment.fileName || "No file uploaded"}
              </p>
              <p>
                <strong>Submitted On:</strong>{" "}
                {assignment.submittedOn || "Not submitted yet"}
              </p>
            </div>

            <div className="assignment-actions">
              <input
                type="file"
                id={`file-${assignment.id}`}
                className="file-input"
                onChange={(e) => handleFileChange(assignment.id, e.target.files[0])}
              />

              <label htmlFor={`file-${assignment.id}`} className="choose-btn">
                Choose File
              </label>

              <button
                className="submit-btn"
                onClick={() => handleSubmit(assignment.id)}
              >
                Submit
              </button>
            </div>

            {selectedFiles[assignment.id] && (
              <p className="selected-file">
                Selected: {selectedFiles[assignment.id].name}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Assignments;