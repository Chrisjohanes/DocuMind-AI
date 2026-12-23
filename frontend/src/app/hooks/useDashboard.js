"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  checkBackendHealth,
  getDocuments,
  summarizeDocument,
  uploadDocument,
  extractDocument,
  deleteDocument,
  askDocumentQuestion,
} from "@/services/api";

const ALLOWED_EXTENSIONS = [".pdf", ".txt"];

export function useDashboard() {
  const [backendStatus, setBackendStatus] = useState(null);
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [summarizingId, setSummarizingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [copiedId, setCopiedId] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [summaries, setSummaries] = useState({});
  const [questions, setQuestions] = useState({});
  const [chatAnswers, setChatAnswers] = useState({});
  const [chatErrors, setChatErrors] = useState({});
  const [askingId, setAskingId] = useState(null);
  const [error, setError] = useState("");
  const [documentError, setDocumentError] = useState("");
  const [uploadMessage, setUploadMessage] = useState("");
  const [toastMessage, setToastMessage] = useState("");
  const [pendingDeleteDoc, setPendingDeleteDoc] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError("");
    setDocumentError("");

    try {
      const [health, result] = await Promise.all([
        checkBackendHealth(),
        getDocuments(),
      ]);
      setBackendStatus(health);
      setDocuments(result);
    } catch (err) {
      setBackendStatus((prev) => {
        if (!prev) {
          setError(err.message);
        } else {
          setDocumentError(err.message);
        }
        return prev;
      });
    } finally {
      setLoading(false);
    }
  }, []);

  const handleFileChange = useCallback((file) => {
    setSelectedFile(file || null);
    setDocumentError("");
    setUploadMessage("");
  }, []);

  const handleUpload = useCallback(async () => {
    if (!selectedFile) {
      setDocumentError("Please select a PDF or TXT file first.");
      return;
    }

    const ext = selectedFile.name
      .slice(selectedFile.name.lastIndexOf("."))
      .toLowerCase();

    if (!ALLOWED_EXTENSIONS.includes(ext)) {
      setDocumentError("Only PDF and TXT files are allowed.");
      return;
    }

    setUploading(true);
    setDocumentError("");
    setUploadMessage("");

    try {
      const uploadedDocument = await uploadDocument(selectedFile);
      await extractDocument(uploadedDocument.id);

      const result = await getDocuments();
      setDocuments(result);
      setSelectedFile(null);
      setUploadMessage(
        `${uploadedDocument.filename} uploaded and processed successfully.`,
      );

      const fileInput = document.getElementById("document-upload");
      if (fileInput) fileInput.value = "";
    } catch (err) {
      setDocumentError(err.message);
      try {
        const result = await getDocuments();
        setDocuments(result);
      } catch {
        // Pertahankan error utama
      }
    } finally {
      setUploading(false);
    }
  }, [selectedFile]);

  const handleSummarize = useCallback(async (documentId) => {
    setSummarizingId(documentId);
    setDocumentError("");

    try {
      const result = await summarizeDocument(documentId);
      setSummaries((prev) => ({
        ...prev,
        [documentId]: result.summary,
      }));
    } catch (err) {
      setDocumentError(err.message);
    } finally {
      setSummarizingId(null);
    }
  }, []);

  const handleQuestionChange = useCallback((documentId, value) => {
    setQuestions((prev) => ({
      ...prev,
      [documentId]: value,
    }));

    setChatErrors((prev) => ({
      ...prev,
      [documentId]: "",
    }));
  }, []);

  const handleAskQuestion = useCallback(
    async (documentId) => {
      const question = questions[documentId]?.trim();

      if (!question) {
        setChatErrors((prev) => ({
          ...prev,
          [documentId]: "Please enter a question first.",
        }));
        return;
      }

      setAskingId(documentId);

      setChatErrors((prev) => ({
        ...prev,
        [documentId]: "",
      }));

      try {
        const result = await askDocumentQuestion(documentId, question);

        setChatAnswers((prev) => ({
          ...prev,
          [documentId]: {
            question: result.question,
            answer: result.answer,
          },
        }));
      } catch (err) {
        setChatErrors((prev) => ({
          ...prev,
          [documentId]: err.message,
        }));
      } finally {
        setAskingId(null);
      }
    },
    [questions],
  );

  const handleCopySummary = useCallback(
    async (documentId) => {
      const text = summaries[documentId];
      if (!text || !navigator?.clipboard) return;
      await navigator.clipboard.writeText(text);
      setCopiedId(documentId);
      setTimeout(() => setCopiedId(null), 1800);
    },
    [summaries],
  );

  const requestDelete = useCallback((doc) => {
    setPendingDeleteDoc(doc);
  }, []);

  const cancelDelete = useCallback(() => {
    if (deletingId) return;
    setPendingDeleteDoc(null);
  }, [deletingId]);

  const confirmDelete = useCallback(async () => {
    if (!pendingDeleteDoc) return;

    const { id: documentId, filename } = pendingDeleteDoc;
    setDeletingId(documentId);
    setDocumentError("");

    try {
      await deleteDocument(documentId);

      setDocuments((prev) => prev.filter((doc) => doc.id !== documentId));
      setSummaries((prev) => {
        const next = { ...prev };
        delete next[documentId];
        return next;
      });

      setPendingDeleteDoc(null);
      setToastMessage(`"${filename}" berhasil dihapus.`);
      setTimeout(() => setToastMessage(""), 3000);
    } catch (err) {
      setDocumentError(err.message);
    } finally {
      setDeletingId(null);
    }
  }, [pendingDeleteDoc]);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const filteredDocuments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return documents.filter((doc) => {
      const matchesQuery = !q || doc.filename?.toLowerCase().includes(q);
      const matchesStatus =
        statusFilter === "all" ? true : doc.status === statusFilter;
      return matchesQuery && matchesStatus;
    });
  }, [documents, searchQuery, statusFilter]);

  return {
    backendStatus,
    documents,
    filteredDocuments,
    loading,
    uploading,
    summarizingId,
    deletingId,
    copiedId,
    selectedFile,
    summaries,
    questions,
    chatAnswers,
    chatErrors,
    askingId,
    error,
    documentError,
    uploadMessage,
    toastMessage,
    pendingDeleteDoc,
    searchQuery,
    statusFilter,
    setSearchQuery,
    setStatusFilter,
    loadDashboard,
    handleFileChange,
    handleUpload,
    handleSummarize,
    handleQuestionChange,
    handleAskQuestion,
    handleCopySummary,
    requestDelete,
    cancelDelete,
    confirmDelete,
  };
}
