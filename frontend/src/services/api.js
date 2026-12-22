const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

// Check backend connection
export async function checkBackendHealth() {
  try {
    const response = await fetch(`${API_BASE_URL}/api/health`);

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    throw new Error(error.message || "Unable to connect to backend server.");
  }
}

// Get all uploaded documents
export async function getDocuments() {
  try {
    const response = await fetch(`${API_BASE_URL}/api/documents`);

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    throw new Error(error.message || "Failed to fetch documents.");
  }
}

// Get document details
export async function getDocumentDetail(documentId) {
  try {
    const response = await fetch(`${API_BASE_URL}/api/documents/${documentId}`);

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    throw new Error(error.message || "Failed to fetch document details.");
  }
}

// Summarize document
export async function summarizeDocument(documentId) {
  try {
    const response = await fetch(
      `${API_BASE_URL}/api/documents/${documentId}/summarize`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      },
    );

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.detail || `HTTP Error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    throw new Error(error.message || "Failed to summarize document.");
  }
}

// Upload document
export async function uploadDocument(file) {
  try {
    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch(`${API_BASE_URL}/api/documents/upload`, {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.detail || "Failed to upload document.");
    }

    return await response.json();
  } catch (error) {
    throw new Error(error.message || "Unable to upload document.");
  }
}

// Extract document text
export async function extractDocument(documentId) {
  try {
    const response = await fetch(
      `${API_BASE_URL}/api/documents/${documentId}/extract`,
      {
        method: "POST",
      },
    );

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.detail || "Failed to extract document text.");
    }

    return await response.json();
  } catch (error) {
    throw new Error(error.message || "Unable to extract document text.");
  }
}
