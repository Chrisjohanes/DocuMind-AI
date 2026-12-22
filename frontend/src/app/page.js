"use client";

import { useEffect, useState } from "react";
import {
  checkBackendHealth,
  getDocuments,
  summarizeDocument,
  uploadDocument,
  extractDocument,
} from "@/services/api";

export default function Home() {
  const [backendStatus, setBackendStatus] = useState(null);
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [summarizingId, setSummarizingId] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [summaries, setSummaries] = useState({});
  const [error, setError] = useState("");
  const [documentError, setDocumentError] = useState("");
  const [uploadMessage, setUploadMessage] = useState("");

  async function loadDashboard() {
    setLoading(true);
    setError("");
    setDocumentError("");

    try {
      const health = await checkBackendHealth();
      setBackendStatus(health);

      const result = await getDocuments();
      setDocuments(result);
    } catch (err) {
      if (!backendStatus) {
        setError(err.message);
      } else {
        setDocumentError(err.message);
      }
    } finally {
      setLoading(false);
    }
  }

  async function handleUpload() {
    if (!selectedFile) {
      setDocumentError("Please select a PDF or TXT file first.");
      return;
    }

    const allowedTypes = [".pdf", ".txt"];
    const fileExtension = selectedFile.name
      .substring(selectedFile.name.lastIndexOf("."))
      .toLowerCase();

    if (!allowedTypes.includes(fileExtension)) {
      setDocumentError("Only PDF and TXT files are allowed.");
      return;
    }

    setUploading(true);
    setDocumentError("");
    setUploadMessage("");

    try {
      // Step 1: Upload document
      const uploadedDocument = await uploadDocument(selectedFile);

      // Step 2: Extract document text
      await extractDocument(uploadedDocument.id);

      // Step 3: Refresh document list
      const result = await getDocuments();
      setDocuments(result);

      setSelectedFile(null);
      setUploadMessage(
        `${uploadedDocument.filename} uploaded and processed successfully.`,
      );

      // Reset file input
      const fileInput = document.getElementById("document-upload");
      if (fileInput) {
        fileInput.value = "";
      }
    } catch (err) {
      setDocumentError(err.message);
      // Refresh in case upload succeeded but extraction failed
      try {
        const result = await getDocuments();
        setDocuments(result);
      } catch {
        // Keep the original error
      }
    } finally {
      setUploading(false);
    }
  }

  async function handleSummarize(documentId) {
    setSummarizingId(documentId);
    setDocumentError("");

    try {
      const result = await summarizeDocument(documentId);

      setSummaries((previous) => ({
        ...previous,
        [documentId]: result.summary,
      }));
    } catch (err) {
      setDocumentError(err.message);
    } finally {
      setSummarizingId(null);
    }
  }

  useEffect(() => {
    loadDashboard();
  }, []);

  return (
    <main className="min-h-screen bg-gray-100 p-6 md:p-10">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">DocuMind AI</h1>

          <p className="text-gray-500 mt-2">AI-Powered Document Assistant</p>
        </header>

        {/* Backend Status */}
        <section className="bg-white border border-gray-200 rounded-xl p-5 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-gray-800">
                Backend Connection
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                FastAPI backend status
              </p>
            </div>

            <span
              className={`text-sm font-medium px-3 py-1 rounded-full ${
                backendStatus?.status === "healthy"
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {backendStatus?.status === "healthy"
                ? "Connected"
                : "Disconnected"}
            </span>
          </div>

          <button
            onClick={loadDashboard}
            disabled={loading || uploading}
            className="mt-4 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white px-4 py-2 rounded-lg text-sm"
          >
            {loading ? "Refreshing..." : "Refresh Dashboard"}
          </button>

          {error && <p className="text-red-600 text-sm mt-3">{error}</p>}
        </section>

        {/* Upload Document */}
        <section className="bg-white border border-gray-200 rounded-xl p-5 mb-6">
          <h2 className="text-xl font-semibold text-gray-900">
            Upload Document
          </h2>

          <p className="text-sm text-gray-500 mt-1 mb-5">
            Upload your PDF or TXT documents for AI processing.
          </p>

          <input
            id="document-upload"
            type="file"
            accept=".pdf,.txt,application/pdf,text/plain"
            onChange={(event) => {
              setSelectedFile(event.target.files?.[0] || null);
              setDocumentError("");
              setUploadMessage("");
            }}
            disabled={uploading}
            className="block w-full text-sm text-gray-600
              file:mr-4 file:py-2 file:px-4
              file:rounded-lg file:border-0
              file:bg-blue-50 file:text-blue-700
              hover:file:bg-blue-100"
          />

          {selectedFile && (
            <p className="text-sm text-gray-500 mt-3">
              Selected: {selectedFile.name}
            </p>
          )}

          <button
            onClick={handleUpload}
            disabled={!selectedFile || uploading}
            className="mt-5 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-medium px-5 py-2.5 rounded-lg text-sm"
          >
            {uploading ? "Uploading and Processing..." : "Upload Document"}
          </button>

          {uploadMessage && (
            <div className="mt-4 bg-green-50 border border-green-200 text-green-700 rounded-lg p-3 text-sm">
              {uploadMessage}
            </div>
          )}
        </section>

        {/* Documents */}
        <section className="bg-white border border-gray-200 rounded-xl p-5">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-xl font-semibold text-gray-900">
                My Documents
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Uploaded documents and AI summaries
              </p>
            </div>

            <span className="text-sm text-gray-500">
              {documents.length} documents
            </span>
          </div>

          {documentError && (
            <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg p-3 mb-4 text-sm">
              {documentError}
            </div>
          )}

          {loading && documents.length === 0 ? (
            <p className="text-gray-500 text-sm">Loading documents...</p>
          ) : documents.length === 0 ? (
            <p className="text-gray-500 text-sm">No documents uploaded yet.</p>
          ) : (
            <div className="space-y-4">
              {documents.map((document) => (
                <div
                  key={document.id}
                  className="border border-gray-200 rounded-lg p-4"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <h3 className="font-medium text-gray-900">
                        {document.filename}
                      </h3>

                      <p className="text-xs text-gray-500 mt-1">
                        {document.file_type.toUpperCase()} ·{" "}
                        {(document.file_size / 1024).toFixed(2)} KB
                      </p>

                      <span className="inline-block mt-2 text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
                        {document.status}
                      </span>
                    </div>

                    <button
                      onClick={() => handleSummarize(document.id)}
                      disabled={
                        summarizingId !== null ||
                        uploading ||
                        document.status !== "processed"
                      }
                      className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white px-4 py-2 rounded-lg text-sm"
                    >
                      {summarizingId === document.id
                        ? "Summarizing..."
                        : "Summarize"}
                    </button>
                  </div>

                  {summaries[document.id] && (
                    <div className="mt-5 border-t border-gray-200 pt-4">
                      <h4 className="font-semibold text-gray-800 mb-2">
                        AI Summary
                      </h4>

                      <div className="text-sm text-gray-700 whitespace-pre-wrap leading-relaxed">
                        {summaries[document.id]}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>

        <footer className="text-center text-xs text-gray-400 mt-8">
          DocuMind AI - Development Environment
        </footer>
      </div>
    </main>
  );
}
