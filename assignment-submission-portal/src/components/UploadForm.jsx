import { useState } from "react";

function UploadForm({ onAddSubmission }) {
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!file) {
      setError("Please upload a file.");
      return;
    }

    const newSubmission = {
      id: Date.now(),
      title: file.name,
      status: "Submitted",
      submittedOn: new Date().toISOString().split("T")[0],
    };

    onAddSubmission(newSubmission);
    setSuccess("Assignment uploaded successfully.");
    setFile(null);
    e.target.reset();
  };

  return (
    <div className="card">
      <h3>Upload Assignment</h3>

      <form onSubmit={handleSubmit} className="upload-form">
        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <button type="submit">Submit Assignment</button>
      </form>

      {error && <p className="error">{error}</p>}
      {success && <p className="success">{success}</p>}
    </div>
  );
}

export default UploadForm;