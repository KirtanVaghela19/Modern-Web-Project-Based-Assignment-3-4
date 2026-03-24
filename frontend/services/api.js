const BASE = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:3001";

async function handleJson(response) {
  const contentType = response.headers.get("content-type") || "";
  const isJson = contentType.includes("application/json");
  const body = isJson ? await response.json() : null;

  if (!response.ok) {
    const error = new Error(body?.error || `Request failed with status ${response.status}`);
    error.status = response.status;
    error.details = body?.details || null;
    throw error;
  }

  return body;
}

export function getOverview() {
  return fetch(`${BASE}/api/overview`).then(handleJson);
}

export function getPapers(topic) {
  const url = topic ? `${BASE}/api/papers?topic=${encodeURIComponent(topic)}` : `${BASE}/api/papers`;
  return fetch(url).then(handleJson);
}

export function getProjects() {
  return fetch(`${BASE}/api/projects`).then(handleJson);
}

export function getResearchers() {
  return fetch(`${BASE}/api/researchers`).then(handleJson);
}

export function submitPaper(payload) {
  return fetch(`${BASE}/api/papers`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  }).then(handleJson);
}
