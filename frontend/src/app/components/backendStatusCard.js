"use client";

import styles from "./dashboard.module.css";
import { useDashboard } from "./hooks/useDashboard";
import { DashboardHeader } from "./components/dashboardHeader";
import { UploadSection } from "./components/uploadSection";
import { DocumentList } from "./components/documentList";

export default function Home() {
  const {
    backendStatus,
    documents,
    processedCount,
    summarizedCount,
    loading,
    uploading,
    summarizingId,
    selectedFile,
    summaries,
    error,
    documentError,
    uploadMessage,
    loadDashboard,
    handleFileChange,
    handleUpload,
    handleSummarize,
  } = useDashboard();

  const isHealthy = backendStatus?.status === "healthy";

  return (
    <main className={styles.pageShell}>
      <div className={styles.container}>
        <DashboardHeader
          totalDocs={documents.length}
          processedCount={processedCount}
          summarizedCount={summarizedCount}
          isHealthy={isHealthy}
        />

        {error && (
          <div className="bg-rose-50 border border-rose-200 text-rose-700 rounded-xl px-4 py-3 mb-6 text-sm flex items-center justify-between gap-4">
            <span>Backend error: {error}</span>
            <button
              onClick={loadDashboard}
              className="underline font-medium shrink-0 cursor-pointer"
            >
              Retry
            </button>
          </div>
        )}

        <UploadSection
          selectedFile={selectedFile}
          uploading={uploading}
          uploadMessage={uploadMessage}
          onFileChange={handleFileChange}
          onUpload={handleUpload}
        />

        <DocumentList
          documents={documents}
          summaries={summaries}
          loading={loading}
          uploading={uploading}
          summarizingId={summarizingId}
          documentError={documentError}
          onRefresh={loadDashboard}
          onSummarize={handleSummarize}
        />

        <footer className="text-center text-xs text-slate-400 mt-8">
          DocuMind AI — Development Environment
        </footer>
      </div>
    </main>
  );
}
