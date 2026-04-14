import { useEffect, useState } from "react";

function Dashboard() {
  const [assignments, setAssignments] = useState([]);

  useEffect(() => {
    const savedAssignments = localStorage.getItem("assignments");
    if (savedAssignments) {
      setAssignments(JSON.parse(savedAssignments));
    }
  }, []);

  const submittedCount = assignments.filter(
    (item) => item.status === "Submitted"
  ).length;

  const pendingCount = assignments.filter(
    (item) => item.status === "Pending"
  ).length;

  return (
    <div className="dashboard-page">
      <div className="page-header">
        <h1>Dashboard</h1>
        <p>Track your assignment progress</p>
      </div>

      <div className="stats-grid">
        <div className="stat-box">
          <h2>{assignments.length}</h2>
          <p>Total Assignments</p>
        </div>

        <div className="stat-box">
          <h2>{submittedCount}</h2>
          <p>Submitted</p>
        </div>

        <div className="stat-box">
          <h2>{pendingCount}</h2>
          <p>Pending</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;