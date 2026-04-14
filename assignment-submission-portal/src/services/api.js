import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000"
});

export const getAssignments = async () => {
  return Promise.resolve({
    data: [
      {
        id: 1,
        title: "React Mini Project",
        subject: "Web Development",
        status: "Submitted",
        submittedOn: "2026-04-12",
        deadline: "2026-04-15",
        grade: "A"
      },
      {
        id: 2,
        title: "Database Assignment",
        subject: "DBMS",
        status: "Pending",
        submittedOn: "-",
        deadline: "2026-04-18",
        grade: "Not Graded"
      }
    ]
  });
};

export const submitAssignment = async (formData) => {
  console.log("Submitted data:", formData);
  return Promise.resolve({
    data: { success: true, message: "Assignment submitted successfully" }
  });
};

export default api;