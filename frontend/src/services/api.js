const API_BASE_URL = (process.env.NEXT_PUBLIC_API_BASE_URL || "").replace(
  /\/+$/,
  "",
);

function buildUrl(path) {
  if (!API_BASE_URL) {
    throw new Error("NEXT_PUBLIC_API_BASE_URL is not configured.");
  }
  return `${API_BASE_URL}${path}`;
}

async function parseError(response, fallbackMessage) {
  try {
    const data = await response.json();
    return (
      data?.detail ||
      data?.message ||
      `${fallbackMessage} (HTTP ${response.status})`
    );
  } catch {
    return `${fallbackMessage} (HTTP ${response.status})`;
  }
}

export async function checkBackendHealth() {
  const response = await fetch(buildUrl("/api/health"), { cache: "no-store" });
  if (!response.ok) {
    throw new Error(await parseError(response, "Backend health check failed"));
  }
  return response.json();
}

export async function getDocuments() {
  const response = await fetch(buildUrl("/api/documents"), {
    cache: "no-store",
  });
  if (!response.ok) {
    throw new Error(await parseError(response, "Failed to fetch documents"));
  }
  return response.json();
}

export async function getDocumentDetail(documentId) {
  const id = encodeURIComponent(documentId);
  const response = await fetch(buildUrl(`/api/documents/${id}`), {
    cache: "no-store",
  });
  if (!response.ok) {
    throw new Error(
      await parseError(response, "Failed to fetch document details"),
    );
  }
  return response.json();
}

export async function uploadDocument(file) {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(buildUrl("/api/documents/upload"), {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error(await parseError(response, "Failed to upload document"));
  }
  return response.json();
}

export async function extractDocument(documentId) {
  const id = encodeURIComponent(documentId);
  const response = await fetch(buildUrl(`/api/documents/${id}/extract`), {
    method: "POST",
  });

  if (!response.ok) {
    throw new Error(
      await parseError(response, "Failed to extract document text"),
    );
  }
  return response.json();
}

export async function summarizeDocument(documentId) {
  const id = encodeURIComponent(documentId);
  const response = await fetch(buildUrl(`/api/documents/${id}/summarize`), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
  });

  if (!response.ok) {
    throw new Error(await parseError(response, "Failed to summarize document"));
  }
  return response.json();
}

export async function deleteDocument(documentId) {
  const id = encodeURIComponent(documentId);
  const response = await fetch(buildUrl(`/api/documents/${id}`), {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error(await parseError(response, "Failed to delete document"));
  }

  if (response.status === 204) {
    return { deleted: true };
  }
  return response.json().catch(() => ({ deleted: true }));
}

export async function askDocumentQuestion(documentId, question) {
  const id = encodeURIComponent(documentId);

  const response = await fetch(buildUrl(`/api/documents/${id}/ask`), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ question }),
  });

  if (!response.ok) {
    throw new Error(
      await parseError(response, "Failed to ask document question"),
    );
  }

  return response.json();
}
