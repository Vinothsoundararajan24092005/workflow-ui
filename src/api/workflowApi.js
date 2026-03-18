const BASE_URL = "http://localhost:8080/workflows";

export async function getWorkflows() {
  const res = await fetch(BASE_URL);
  return res.json();
}

export async function createWorkflow(data) {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) throw new Error("Create failed");
  return res.json();
}

export async function getWorkflowById(id) {
  const res = await fetch(`${BASE_URL}/${id}`);
  return res.json();
}

export async function updateWorkflow(id, data) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) throw new Error("Update failed");
  return res.json();
}

export async function executeWorkflow(data) {
  const res = await fetch(`${BASE_URL}/execute`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  return res.json();
}