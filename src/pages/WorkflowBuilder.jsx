import { useEffect } from "react";
import ReactFlow, {
  useNodesState,
  useEdgesState,
  addEdge,
  MiniMap,
  Controls,
  Background,
} from "reactflow";
import "reactflow/dist/style.css";

import {
  getWorkflowById,
  updateWorkflow,
  executeWorkflow,
} from "../api/workflowApi";

export default function WorkflowBuilder({ workflowId }) {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);

  // 🔥 LOAD WORKFLOW
  useEffect(() => {
    if (!workflowId) return;

    async function load() {
      const data = await getWorkflowById(workflowId);

      let parsedNodes = [];
      let parsedEdges = [];

      try {
        parsedNodes = JSON.parse(data.nodesJson || "[]");
        parsedEdges = JSON.parse(data.edgesJson || "[]");
      } catch (e) {
        console.error("JSON parse error");
      }

      // ✅ FIX: If no nodes → create START node
      if (parsedNodes.length === 0) {
        parsedNodes = [
          {
            id: "1",
            position: { x: 250, y: 150 },
            data: { label: "Start" },
            style: {
              background: "#020617",
              color: "white",
              border: "2px solid #22c55e",
              borderRadius: "10px",
              padding: "10px",
            },
          },
        ];
      }

      setNodes(parsedNodes);
      setEdges(parsedEdges);
    }

    load();
  }, [workflowId]);

  // ➕ ADD NODE
  function addNode() {
    const newNode = {
      id: Date.now().toString(),
      position: {
        x: Math.random() * 400,
        y: Math.random() * 400,
      },
      data: { label: "Step" },
     style: {
  background: "#020617",
  color: "white",
  borderRadius: "12px",
  padding: "10px",
  border: "1px solid rgba(99,102,241,0.6)",
  boxShadow: "0 0 12px rgba(99,102,241,0.4)",
}
    };

    setNodes((n) => [...n, newNode]);
  }

  // 💾 SAVE
  async function handleSave() {
    try {
      await updateWorkflow(workflowId, {
        name: "Workflow",
        version: 1,
        isActive: true,
        inputSchema: "{}",
        startStepId: nodes[0]?.id,
        nodesJson: JSON.stringify(nodes),
        edgesJson: JSON.stringify(edges),
      });

      alert("✅ Saved");
    } catch (err) {
      alert(err.message);
    }
  }

  // ▶️ EXECUTE
  async function handleExecute() {
    const path = await executeWorkflow({
      nodesJson: JSON.stringify(nodes),
      edgesJson: JSON.stringify(edges),
      startStepId: nodes[0]?.id,
    });

    for (let id of path) {
      setNodes((nds) =>
        nds.map((n) =>
          n.id === id
            ? {
                ...n,
                style: {
                  ...n.style,
                  border: "2px solid #22c55e",
                  boxShadow: "0 0 20px #22c55e",
                },
              }
            : n
        )
      );

      await new Promise((r) => setTimeout(r, 1000));
    }
  }

  return (
    <div style={{ height: "100vh" }}>
      {/* HEADER */}
      <div
        style={{
          display: "flex",
          gap: "10px",
          padding: "10px",
          background: "#020617",
        }}
      >
        <button onClick={addNode}>+ Step</button>
        <button onClick={handleSave}>Save</button>
        <button onClick={handleExecute}>Execute</button>
      </div>

      {/* FLOW */}
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onConnect={(c) => setEdges((e) => addEdge(c, e))}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        fitView
      >
        <MiniMap />
        <Controls />
        <Background gap={20} />
      </ReactFlow>
    </div>
  );
}