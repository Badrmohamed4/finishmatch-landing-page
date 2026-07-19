"use client";

import { useRef, useState, type DragEvent } from "react";
import { validateFiles } from "@/lib/validation";

interface FileUploadProps {
  files: File[];
  onChange: (files: File[]) => void;
  error: string | null;
  setError: (error: string | null) => void;
}

export default function FileUpload({ files, onChange, error, setError }: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  function addFiles(newFiles: FileList | File[]) {
    const merged = [...files, ...Array.from(newFiles)];
    const validationError = validateFiles(merged);
    if (validationError) {
      setError(validationError);
      return;
    }
    setError(null);
    onChange(merged);
  }

  function handleDrop(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files?.length) addFiles(e.dataTransfer.files);
  }

  function removeFile(index: number) {
    setError(null);
    onChange(files.filter((_, i) => i !== index));
  }

  function formatSize(bytes: number) {
    if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  return (
    <div>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === "Enter" && inputRef.current?.click()}
        className={`flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed px-6 py-8 text-center transition-colors duration-150 ${
          isDragging
            ? "border-primary bg-primary/[0.04]"
            : error
            ? "border-red-300 bg-red-50/40"
            : "border-black/15 bg-white hover:border-primary/40 hover:bg-surface"
        }`}
      >
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <path
            d="M14 18V6M14 6 9.5 10.5M14 6l4.5 4.5"
            stroke="#5B3DF5" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
          />
          <path
            d="M6 18v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"
            stroke="#5B3DF5" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
          />
        </svg>
        <p className="text-sm font-medium text-ink">
          <span className="text-primary">Click to upload</span> or drag and drop
        </p>
        <p className="text-xs text-ink-light">Images, PDF, or ZIP — up to 50 MB per file</p>
        <input
          ref={inputRef}
          type="file"
          multiple
          accept=".jpg,.jpeg,.png,.webp,.heic,.pdf,.zip,image/*,application/pdf,application/zip"
          className="hidden"
          onChange={(e) => e.target.files && addFiles(e.target.files)}
        />
      </div>

      {error && (
        <p className="mt-2 text-xs font-medium text-red-600" role="alert">
          {error}
        </p>
      )}

      {files.length > 0 && (
        <ul className="mt-3 flex flex-col gap-2">
          {files.map((file, i) => (
            <li
              key={`${file.name}-${i}`}
              className="flex items-center justify-between gap-3 rounded-lg bg-surface px-3.5 py-2.5 text-sm"
            >
              <span className="truncate text-ink">{file.name}</span>
              <div className="flex shrink-0 items-center gap-3">
                <span className="text-xs text-ink-light">{formatSize(file.size)}</span>
                <button
                  type="button"
                  onClick={() => removeFile(i)}
                  aria-label={`Remove ${file.name}`}
                  className="text-ink-light transition-colors hover:text-red-600"
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M3 3l8 8M11 3l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
