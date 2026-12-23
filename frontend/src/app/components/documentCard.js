import styles from "../dashboard.module.css";

const STATUS_STYLE = {
  processed: "bg-emerald-50 text-emerald-700 border-emerald-200",
  processing: "bg-amber-50 text-amber-700 border-amber-200",
  failed: "bg-rose-50 text-rose-700 border-rose-200",
};

export function DocumentCard({
  documentItem,
  summary,
  isSummarizing,
  isDeleting,
  isCopied,
  disableSummarize,
  disableDelete,
  onSummarize,
  onDelete,
  onCopySummary,
}) {
  const badgeClass =
    STATUS_STYLE[documentItem.status] ||
    "bg-slate-100 text-slate-700 border-slate-200";

  return (
    <article className="group border border-slate-200 hover:border-blue-200 rounded-xl p-4 bg-white transition">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0">
          <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-700 font-mono text-xs font-bold flex items-center justify-center shrink-0 border border-blue-100">
            {documentItem.file_type?.toUpperCase() || "DOC"}
          </div>

          <div className="min-w-0">
            <h3 className="font-semibold text-slate-900 truncate">
              {documentItem.filename}
            </h3>
            <div className="flex flex-wrap items-center gap-2 mt-1 text-xs text-slate-500">
              <span>{(documentItem.file_size / 1024).toFixed(1)} KB</span>
              <span>•</span>
              <span
                className={`px-2 py-0.5 rounded-full border font-medium ${badgeClass}`}
              >
                {documentItem.status}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onSummarize(documentItem.id)}
            disabled={disableSummarize || documentItem.status !== "processed"}
            className="inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-blue-600 disabled:bg-slate-200 disabled:text-slate-400 text-white text-sm font-medium px-4 py-2 rounded-lg transition cursor-pointer disabled:cursor-not-allowed"
          >
            {isSummarizing ? (
              <>
                <span className="w-3.5 h-3.5 rounded-full border-2 border-white/40 border-t-white animate-spin" />
                Summarizing...
              </>
            ) : summary ? (
              "Regenerate"
            ) : (
              "Summarize"
            )}
          </button>

          <button
            type="button"
            onClick={() => onDelete(documentItem)}
            disabled={disableDelete}
            className="inline-flex items-center justify-center gap-1.5 border border-rose-200 bg-rose-50 hover:bg-rose-600 hover:text-white hover:border-rose-600 disabled:opacity-50 text-rose-700 text-sm font-medium px-3 py-2 rounded-lg transition cursor-pointer disabled:cursor-not-allowed"
          >
            {isDeleting ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>

      {summary && (
        <div className={`${styles.summaryPanel} mt-4 p-4`}>
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-blue-700">
              AI Summary
            </span>
            <button
              type="button"
              onClick={() => onCopySummary(documentItem.id)}
              className="text-xs font-medium text-slate-600 hover:text-blue-700 bg-white border border-slate-200 px-2.5 py-1 rounded-md transition cursor-pointer"
            >
              {isCopied ? "Copied!" : "Copy"}
            </button>
          </div>
          <p className="text-sm text-slate-700 whitespace-pre-wrap leading-relaxed">
            {summary}
          </p>
        </div>
      )}
    </article>
  );
}
