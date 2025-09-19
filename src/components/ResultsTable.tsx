import React from 'react';
import { ExtractedResume } from '@/types';
import { Badge } from './UI';
import { Icons } from './UI';

function normalizePhone(s: string): string {
  // keep leading +, strip everything else
  let out = s.trim();
  const hasPlus = out.startsWith('+');
  out = out.replace(/[^\d]/g, '');
  return (hasPlus ? '+' : '') + out;
}

function formatPhoneForDisplay(raw: string): string {
  // Make phones compact and single-line using NBSP/Thin spaces
  const NBSP = '\u00A0';
  const THIN = '\u2009';

  const normalized = normalizePhone(raw);
  const ccMatch = normalized.match(/^\+\d{1,3}/);
  const cc = ccMatch ? ccMatch[0] : '';
  const rest = normalized.slice(cc.length);

  // India (+91): 10-digit subscriber numbers -> 5 5 grouping
  if (cc === '+91' && rest.length === 10) {
    return `${cc}${NBSP}${rest.slice(0, 5)}${THIN}${rest.slice(5)}`;
  }

  // North America (+1) or 10-digit without CC: (XXX) XXX-XXXX
  if ((cc === '+1' && rest.length === 10) || (!cc && rest.length === 10)) {
    const prefix = cc ? cc + NBSP : '';
    return `${prefix}(${rest.slice(0, 3)})${NBSP}${rest.slice(3, 6)}-${rest.slice(6)}`;
  }

  // Generic fallback: group every 3–4 digits with thin spaces
  const grouped = rest.replace(/(\d{3,4})(?=\d)/g, `$1${THIN}`);
  return (cc ? cc + NBSP : '') + grouped;
}

export default function ResultsTable({ data }: { data: ExtractedResume | null }) {
  const skills = data?.skills ?? [];

  // Prefer the first raw phone from meta for tel: link; fall back to best display phone
  const rawPhone = data?.meta.allPhones?.[0] || data?.phone || '';

  return (
    <div className="mt-6">
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              {['Filename', 'Name', 'Email', 'Phone', 'Skills'].map((h) => (
                <th key={h} className="th">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr className="bg-white">
              <td className="td">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-red-100">
                    <Icons.pdf className="h-3.5 w-3.5 text-red-600" />
                  </span>
                  <span className="truncate max-w-[260px]" title={data?.filename ?? ''}>
                    {data?.filename ?? '—'}
                  </span>
                </div>
              </td>
              <td className="td">{data?.name ?? '—'}</td>
              <td className="td">
                {data?.email ? (
                  <a className="text-blue-600 hover:underline" href={`mailto:${data.email}`}>{data.email}</a>
                ) : '—'}
              </td>

              {/* PHONE — single line, nicer formatting, clickable */}
              <td className="td">
                {rawPhone ? (
                  <a
                    href={`tel:${normalizePhone(rawPhone)}`}
                    className="font-medium font-mono whitespace-nowrap inline-block rounded-lg px-2 py-1 bg-slate-50 border border-slate-200"
                    title={(data?.meta.allPhones || []).join(', ')}
                  >
                    {formatPhoneForDisplay(rawPhone)}
                  </a>
                ) : '—'}
              </td>

              <td className="td">
                {skills.length ? (
                  <div className="flex flex-wrap gap-2">
                    {skills.map((s) => (
                      <Badge key={s}>{s}</Badge>
                    ))}
                  </div>
                ) : '—'}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {data ? (
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="card">
            <div className="card-header pb-2 text-sm font-semibold">All Emails</div>
            <div className="card-body pt-0">
              <div className="text-xs text-slate-700 break-words">
                {data.meta.allEmails.length ? data.meta.allEmails.join(', ') : '—'}
              </div>
            </div>
          </div>
          <div className="card">
            <div className="card-header pb-2 text-sm font-semibold">All Phones</div>
            <div className="card-body pt-0">
              <div className="text-xs text-slate-700 break-words">
                {data.meta.allPhones.length ? data.meta.allPhones.join(', ') : '—'}
              </div>
            </div>
          </div>
          <div className="card">
            <div className="card-header pb-2 text-sm font-semibold">Document</div>
            <div className="card-body pt-0">
              <div className="text-xs text-slate-700">Pages: <span className="font-semibold">{data.meta.pages}</span></div>
              <div className="text-xs text-slate-700 mt-1">Chars: <span className="font-semibold">{data.meta.textLength}</span></div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
