import { useState } from "react";

export default function CreateWorkflowModal({ onClose, onCreate }) {
  const [name, setName] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) return;

    onCreate(name);
    setName("");
  }

  return (
    <div className="modal-overlay">
      <div className="modal glass">
        <h2>Create Workflow</h2>

        <form onSubmit={handleSubmit}>
          <input
            placeholder="Workflow name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <div className="modal-actions">
            <button className="btn">Create</button>
            <button className="btn cancel" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}