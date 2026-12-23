export function dashboardHeader({
  totalDocs,
  processedCount,
  summarizedCount,
  isHealthy,
}) {
  return (
    <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
      <div>
        <div className="inline-flex items-center gap-2 text-xs font-medium px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200 mb-3">
          <span
            className={`w-2 h-2 rounded-full ${
              isHealthy ? "bg-emerald-500" : "bg-rose-500"
            }`}
          />
          {isHealthy ? "FastAPI Online" : "Backend Offline"}
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          DocuMind AI
        </h1>
        <p className="text-slate-500 mt-1">
          AI-Powered Document Assistant — upload, extract, and summarize in
          seconds.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-2.5 text-center">
        <div className="bg-white border border-slate-200 rounded-xl px-3.5 py-2">
          <div className="text-lg font-semibold text-slate-900">
            {totalDocs}
          </div>
          <div className="text-[11px] text-slate-500">Docs</div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl px-3.5 py-2">
          <div className="text-lg font-semibold text-emerald-600">
            {processedCount}
          </div>
          <div className="text-[11px] text-slate-500">Ready</div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl px-3.5 py-2">
          <div className="text-lg font-semibold text-blue-600">
            {summarizedCount}
          </div>
          <div className="text-[11px] text-slate-500">Summaries</div>
        </div>
      </div>
    </header>
  );
}
