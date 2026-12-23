"use client";

import styles from "./dashboard.module.css";
import { useDashboard } from "./hooks/useDashboard";
import { UploadSection } from "./components/uploadSection";
import { DocumentCard } from "./components/documentCard";
import { ConfirmDeleteModal } from "./components/confirmDeleteModal";

export default function Home() {
  const {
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
    handleCopySummary,
    handleQuestionChange,
    handleAskQuestion,
    requestDelete,
    cancelDelete,
    confirmDelete,
  } = useDashboard();

  const isHealthy = backendStatus?.status === "healthy";

  const processedCount = documents.filter(
    (d) => d.status === "processed",
  ).length;

  return (
    <div className={styles.workspaceShell}>
      {/* Sticky Topbar */}
      <header className={styles.topbar}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-600 text-white font-bold flex items-center justify-center shadow-sm">
              D
            </div>

            <div>
              <h1 className="text-base font-bold text-slate-900 leading-tight">
                DocuMind AI
              </h1>
              <p className="text-xs text-slate-500">Document Assistant</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 text-xs font-medium px-3 py-1.5 rounded-full bg-slate-100 text-slate-700">
              <span
                className={`w-2 h-2 rounded-full ${
                  isHealthy ? "bg-emerald-500" : "bg-rose-500"
                }`}
              />

              {isHealthy ? "API Connected" : "API Offline"}
            </div>

            <button
              onClick={loadDashboard}
              disabled={loading || uploading || Boolean(deletingId)}
              className="text-xs sm:text-sm font-medium px-3.5 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-50 transition cursor-pointer"
            >
              {loading ? "Syncing..." : "Refresh"}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {error && (
          <div className="mb-6 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 flex items-center justify-between gap-4">
            <span>Backend unreachable: {error}</span>

            <button
              onClick={loadDashboard}
              className="font-semibold underline cursor-pointer"
            >
              Retry
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Rail: Upload & Stats */}
          <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            <div className="grid grid-cols-2 gap-3">
              <div className={`${styles.bentoCard} p-4`}>
                <div className="text-xs text-slate-500">Total Docs</div>

                <div className="text-2xl font-bold text-slate-900 mt-1">
                  {documents.length}
                </div>
              </div>

              <div className={`${styles.bentoCard} p-4`}>
                <div className="text-xs text-slate-500">Ready to AI</div>

                <div className="text-2xl font-bold text-emerald-600 mt-1">
                  {processedCount}
                </div>
              </div>
            </div>

            <UploadSection
              selectedFile={selectedFile}
              uploading={uploading}
              uploadMessage={uploadMessage}
              onFileChange={handleFileChange}
              onUpload={handleUpload}
            />
          </div>

          {/* Right Rail: Documents */}
          <section className={`${styles.bentoCard} lg:col-span-8 p-5 sm:p-6`}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  My Documents
                </h2>

                <p className="text-xs text-slate-500 mt-0.5">
                  Summarize or ask AI questions about your documents.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari nama file..."
                  className="text-sm px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                />

                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="text-sm px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-700"
                >
                  <option value="all">All</option>
                  <option value="processed">Processed</option>
                  <option value="failed">Failed</option>
                </select>
              </div>
            </div>

            {documentError && (
              <div className="mb-4 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                {documentError}
              </div>
            )}

            {loading && documents.length === 0 ? (
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-24 rounded-xl bg-slate-100 animate-pulse"
                  />
                ))}
              </div>
            ) : filteredDocuments.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-200 py-12 text-center">
                <p className="text-sm font-medium text-slate-700">
                  Tidak ada dokumen yang cocok
                </p>

                <p className="text-xs text-slate-500 mt-1">
                  Coba reset filter atau unggah dokumen baru di panel kiri.
                </p>
              </div>
            ) : (
              <div className="space-y-3.5">
                {filteredDocuments.map((doc) => (
                  <DocumentCard
                    key={doc.id}
                    documentItem={doc}
                    summary={summaries[doc.id]}
                    isSummarizing={summarizingId === doc.id}
                    isDeleting={deletingId === doc.id}
                    isCopied={copiedId === doc.id}
                    question={questions[doc.id] || ""}
                    chatAnswer={chatAnswers[doc.id]}
                    chatError={chatErrors[doc.id]}
                    isAsking={askingId === doc.id}
                    disableSummarize={
                      summarizingId !== null || deletingId !== null || uploading
                    }
                    disableDelete={
                      deletingId !== null ||
                      summarizingId !== null ||
                      askingId !== null ||
                      uploading
                    }
                    disableAsk={
                      askingId !== null ||
                      deletingId !== null ||
                      summarizingId !== null ||
                      uploading
                    }
                    onSummarize={handleSummarize}
                    onDelete={() => requestDelete(doc)}
                    onCopySummary={handleCopySummary}
                    onQuestionChange={handleQuestionChange}
                    onAskQuestion={handleAskQuestion}
                  />
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-40 rounded-xl border border-emerald-200 bg-emerald-600 px-4 py-2.5 text-sm font-medium text-white shadow-lg">
          {toastMessage}
        </div>
      )}

      <ConfirmDeleteModal
        targetDoc={pendingDeleteDoc}
        isDeleting={Boolean(deletingId)}
        onCancel={cancelDelete}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
