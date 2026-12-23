import styles from "../dashboard.module.css";

export function UploadSection({
  selectedFile,
  uploading,
  uploadMessage,
  onFileChange,
  onUpload,
}) {
  return (
    <section className={`${styles.card} p-6 mb-6`}>
      <div className="flex items-start justify-between gap-4 mb-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Upload Document
          </h2>
          <p className="text-sm text-slate-500 mt-0.5">
            Format didukung: PDF dan TXT. File akan diunggah lalu diekstrak
            otomatis.
          </p>
        </div>
      </div>

      <label
        htmlFor="document-upload"
        className={`${styles.dropzone} block p-5 cursor-pointer`}
      >
        <input
          id="document-upload"
          type="file"
          accept=".pdf,.txt,application/pdf,text/plain"
          onChange={(e) => onFileChange(e.target.files?.[0] || null)}
          disabled={uploading}
          className="block w-full text-sm text-slate-600
            file:mr-4 file:py-2 file:px-4
            file:rounded-lg file:border-0
            file:bg-blue-600 file:text-white file:font-medium
            hover:file:bg-blue-700 cursor-pointer"
        />
        <p className="text-xs text-slate-500 mt-2.5">
          {selectedFile
            ? `File terpilih: ${selectedFile.name} (${(selectedFile.size / 1024).toFixed(1)} KB)`
            : "Klik untuk memilih file atau tarik dokumen ke area ini."}
        </p>
      </label>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          onClick={onUpload}
          disabled={!selectedFile || uploading}
          className="bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white font-medium px-5 py-2.5 rounded-lg text-sm transition cursor-pointer disabled:cursor-not-allowed"
        >
          {uploading ? "Uploading & Extracting..." : "Upload Document"}
        </button>
      </div>

      {uploadMessage && (
        <div className="mt-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg px-4 py-3 text-sm">
          {uploadMessage}
        </div>
      )}
    </section>
  );
}
