import React, { useCallback, useMemo, useState } from 'react';
import DropZone from './components/DropZone';
import ResultsTable from './components/ResultsTable';
import { extractPdfText } from './lib/pdf';
import { buildExtractedResume } from './lib/parse';
import { downloadJson } from './lib/download';
import type { ExtractedResume, ParseError } from './types';
import { Button, Card, CardBody, CardHeader, Icons } from './components/UI';

export default function App() {
  const [status, setStatus] = useState<'idle' | 'reading' | 'parsing' | 'done' | 'error'>('idle');
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [resume, setResume] = useState<ExtractedResume | null>(null);

  const reset = useCallback(() => {
    setStatus('idle');
    setError(null);
    setProgress(0);
    setResume(null);
  }, []);

  const onFile = useCallback(async (file: File) => {
    setError(null);
    setProgress(0);
    setStatus('reading');
    setResume(null);

    try {
      const { text, pages } = await extractPdfText(file, (page, total) => {
        setProgress(Math.round((page / total) * 100));
      });
      setStatus('parsing');
      const base = buildExtractedResume(file.name, text);
      base.meta.pages = pages;
      setResume(base);
      setStatus('done');
    } catch (e: any) {
      const err = e as ParseError | Error;
      setError((err as any).message || 'Something went wrong.');
      setStatus('error');
    }
  }, []);

  const canExport = useMemo(() => status === 'done' && !!resume, [status, resume]);
  const hint = 'Max size 15MB. If your PDF is scanned (image-only), text extraction will fail.';

  return (
    <div className="min-h-screen">
      {/* Top AppBar */}
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm">
              <Icons.check className="h-4 w-4" />
            </span>
            <div>
              <div className="text-sm font-semibold leading-5">Resume Extractor</div>
              <div className="text-xs text-slate-500">Prototype • SPA • Client-side only</div>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-2">
            <span className="kbd">PDF</span>
            <span className="text-xs text-slate-500">Drop anywhere</span>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="mx-auto max-w-5xl px-4 py-8">
        <div className="grid grid-cols-1 gap-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-xl font-semibold">Upload resume</h1>
                  <p className="mt-1 text-sm text-slate-600">
                    Drag & drop a <span className="font-medium">single PDF</span>. We’ll extract Name, Email, Phone, and Skills.
                  </p>
                </div>
                <div className="hidden sm:flex items-center gap-2">
                  <Button variant="ghost" onClick={reset} aria-label="Reset and try another PDF">
                    Reset
                  </Button>
                  <Button
                    onClick={() => resume && downloadJson(resume)}
                    disabled={!canExport}
                    aria-label="Export extracted JSON"
                  >
                    Export JSON
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardBody>
              <DropZone
                onFile={onFile}
                disabled={status === 'reading' || status === 'parsing'}
                error={error}
                status={status}
                progressPct={progress}
                hint={hint}
              />
              {/* Mobile action bar */}
              <div className="mt-4 flex gap-2 sm:hidden">
                <Button variant="ghost" onClick={reset}>Reset</Button>
                <Button onClick={() => resume && downloadJson(resume)} disabled={!canExport}>Export JSON</Button>
              </div>
            </CardBody>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <h2 className="text-base font-semibold">Extraction result</h2>
                {status === 'done' && (
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-green-700">
                    <span className="h-2 w-2 rounded-full bg-green-500" />
                    Ready
                  </span>
                )}
                {status !== 'done' && (
                  <span className="text-xs text-slate-500">Awaiting PDF…</span>
                )}
              </div>
            </CardHeader>
            <CardBody>
              <ResultsTable data={resume} />
              {status === 'idle' && (
                <div className="mt-4 text-sm text-slate-500">
                  Tip: Try a resume that includes contact details and a skills section for best results.
                </div>
              )}
              {status === 'error' && (
                <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                  {error}
                </div>
              )}
            </CardBody>
          </Card>

          <Card>
            <CardBody className="py-4">
              <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600">
                <div>
                  <span className="font-medium">Notes:</span> No data leaves your browser. Encrypted/corrupt/scan-only PDFs are handled with clear errors.
                </div>
                <div className="flex items-center gap-2">
                  <span className="kbd">⌘</span>
                  <span>/</span>
                  <span> Accessibility-first, responsive layout</span>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>
      </main>
    </div>
  );
}
