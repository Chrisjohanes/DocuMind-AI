import styles from "../dashboard.module.css";
import { DocumentCard } from "./documentCard";

export function DocumentList({
  documents,
  summaries,
  loading,
  uploading,
  summarizingId,
  documentError,
  onRefresh,
  onSummarize,
}) {
  return (
    <section className={`${styles.card} p-6`}>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">My Documents</h2>
          <p className="text-sm text-slate-500 mt-0.5">
            Kelola dokumen yang sudah diproses dan lihat ringkasan AI.
          </p>
        </div>

        <button
          onClick={onRefresh}
          disabled={loading || uploading}
          className="border border-slate-200 hover:bg-slate-50 disabled:opacity-50 text-slate-700 px-3.5 py-2 rounded-lg text-sm font-medium transition cursor-pointer"
        >
          {loading ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      {documentError && (
        <div className="bg-rose-50 border border-rose-200 text-rose-700 rounded-lg px-4 py-3 mb-4 text-sm">
          {documentError}
        </div>
      )}

      {loading && documents.length === 0 ? (
        <div className="space-y-3">
          {[1, 2].map((n) => (
            <div
              key={n}
              className="h-24 rounded-xl bg-slate-100 animate-pulse"
            />
          ))}
        </div>
      ) : documents.length === 0 ? (
        <div className="text-center py-10 border border-dashed border-slate-200 rounded-xl">
          <p className="text-sm font-medium text-slate-700">
            Belum ada dokumen
          </p>
          <p className="text-xs text-slate-500 mt-1">
            Unggah file PDF atau TXT di atas untuk memulai.
          </p>
        </div>
      ) : (
        <div className="space-y-3.5">
          {documents.map((doc) => (
            <DocumentCard
              key={doc.id}
              documentItem={doc}
              summary={summaries[doc.id]}
              isSummarizing={summarizingId === doc.id}
              disableSummarize={summarizingId !== null || uploading}
              onSummarize={onSummarize}
            />
          ))}
        </div>
      )}
    </section>
  );
}
