import React from 'react';
import { useDropzone } from 'react-dropzone';
import { Icons } from './UI';

type Props = {
  onFile: (file: File) => void;
  disabled?: boolean;
  error?: string | null;
  status: 'idle' | 'reading' | 'parsing' | 'done' | 'error';
  progressPct: number;
  hint?: string;
};

/**
 * NOTE: This component previously used the global `.card` style,
 * which made it look like a "card inside a card" and caused the
 * floating icon chip to appear misaligned (as in the screenshot).
 *
 * Fix: remove the inner card styling and render a single, clean
 * dashed drop area that visually matches the outer card. This keeps
 * all functionality intact while eliminating the UI inconsistency.
 */
export default function DropZone({
  onFile,
  disabled,
  error,
  status,
  progressPct,
  hint,
}: Props) {
  const { getRootProps, getInputProps, isDragActive, fileRejections } = useDropzone({
    accept: { 'application/pdf': ['.pdf'] },
    multiple: false,
    maxFiles: 1,
    maxSize: 15 * 1024 * 1024,
    disabled,
    onDrop: (accepted) => {
      if (accepted.length === 1) onFile(accepted[0]);
    },
  });

  const showInlineError = error || fileRejections.length > 0;

  const baseBorder =
    'border-2 border-dashed rounded-2xl transition focus:outline-none focus:ring-2 focus:ring-blue-500/30';
  const borderColor = isDragActive
    ? 'border-blue-500 bg-blue-50/40'
    : showInlineError
    ? 'border-red-400 bg-red-50/30'
    : 'border-slate-300 bg-slate-50';

  return (
    <div
      {...getRootProps()}
      className={`${baseBorder} ${borderColor} w-full p-8 text-center cursor-pointer`}
      aria-disabled={disabled}
      role="button"
      aria-label="Upload PDF resume by drag and drop or click to browse"
    >
      <input {...getInputProps()} />

      {/* Icon + Title */}
      <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-white text-blue-600 ring-1 ring-slate-200 shadow-sm">
        <Icons.upload className="h-5 w-5" />
      </div>

      <p className="text-lg font-semibold">Drag & drop a single PDF resume here</p>
      <p className="mt-1 text-sm text-slate-600">or click to browse</p>

      {/* Progress */}
      {(status === 'reading' || status === 'parsing') && (
        <div className="mt-4">
          <div className="mb-2 flex items-center justify-center gap-2 text-sm text-slate-700">
            <Icons.spinner className="h-4 w-4 text-blue-600" />
            <span>{status === 'reading' ? 'Extracting text…' : 'Parsing resume…'}</span>
          </div>
          <div className="mx-auto h-2 w-full max-w-lg overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-2 bg-blue-600 transition-all"
              style={{ width: `${progressPct}%` }}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progressPct}
              role="progressbar"
            />
          </div>
        </div>
      )}

      {/* Helper / Errors */}
      {showInlineError ? (
        <p className="mt-3 text-sm text-red-600">
          {error || 'Invalid file. Please upload one PDF under 15MB.'}
        </p>
      ) : (
        hint && <p className="mt-3 text-xs text-slate-500">{hint}</p>
      )}
    </div>
  );
}
