import { useState } from "react";
import Dashboard from "./pages/Dashboard";
import WorkflowBuilder from "./pages/WorkflowBuilder";

export default function App() {
  const [page, setPage] = useState("dashboard");
  const [selectedWorkflowId, setSelectedWorkflowId] = useState(null);

  return (
    <>
      {page === "dashboard" && (
        <Dashboard
          setPage={setPage}
          setSelectedWorkflowId={setSelectedWorkflowId}
        />
      )}

      {page === "builder" && (
        <WorkflowBuilder workflowId={selectedWorkflowId} />
      )}
    </>
  );
}