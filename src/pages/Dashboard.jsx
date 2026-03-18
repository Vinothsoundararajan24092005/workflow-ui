import { useEffect, useState } from "react";
import { getWorkflows, createWorkflow } from "../api/workflowApi";
import CreateWorkflowModal from "../components/CreateWorkflowModal";

export default function Dashboard({ setPage, setSelectedWorkflowId }) {
  const [workflows, setWorkflows] = useState([]);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    loadWorkflows();
  }, []);

  async function loadWorkflows() {
    const data = await getWorkflows();
    setWorkflows(data);
  }

  // ✅ Create workflow (NO redirect)
  async function handleCreate(name) {
    const payload = {
      name,
      version: 1,
      isActive: true,
      inputSchema: "{}",
      startStepId: null,
      nodesJson: "[]",
      edgesJson: "[]",
    };

    await createWorkflow(payload);

    setShowModal(false);
    await loadWorkflows();
  }

  return (
    <div className="container">
      <h1>Workflows</h1>

      <button className="btn" onClick={() => setShowModal(true)}>
        ➕ Create Workflow
      </button>

      <div className="grid">
        {workflows.map((wf) => (
          <div
            key={wf.id}
            className="card glass"
            style={{ cursor: "pointer" }}
            onClick={() => {
              setSelectedWorkflowId(wf.id);
              setPage("builder");
            }}
          >
            {wf.name}
          </div>
        ))}
      </div>

      {showModal && (
        <CreateWorkflowModal
          onClose={() => setShowModal(false)}
          onCreate={handleCreate}
        />
      )}
    </div>
  );
}