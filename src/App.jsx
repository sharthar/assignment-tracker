import { useState } from "react";
import "./App.css";

function App() {
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [status, setStatus] = useState("Pending");
  const [assignments, setAssignments] = useState([]);

  const addAssignment = () => {
    if (!title || !subject || !dueDate) return;

    setAssignments([
      ...assignments,
      { title, subject, dueDate, status }
    ]);

    setTitle("");
    setSubject("");
    setDueDate("");
    setStatus("Pending");
  };

  return (
    <div className="container">
      <h1>Assignment Tracker</h1>

      <div className="form">
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" />
        <input value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Subject" />
        <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />

        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option>Pending</option>
          <option>Submitted</option>
          <option>Late</option>
        </select>

        <button onClick={addAssignment}>Add</button>
      </div>

      <ul>
        {assignments.map((a, i) => (
          <li key={i}>
            {a.title} - {a.subject} - {a.status}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;