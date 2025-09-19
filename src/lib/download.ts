import { ExtractedResume } from '@/types';
import { ExtractedResumeSchema } from './validators';

export function downloadJson(data: ExtractedResume, defaultName = 'resume-extracted.json') {
  const parsed = ExtractedResumeSchema.safeParse(data);
  if (!parsed.success) {
    throw new Error('Export validation failed.');
  }
  const blob = new Blob([JSON.stringify(parsed.data, null, 2)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  const base = data.filename?.replace(/\.[^.]+$/, '') || 'resume';
  a.download = `${base}-extracted.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
