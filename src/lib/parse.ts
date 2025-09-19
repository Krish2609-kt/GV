import { ExtractedResume } from '@/types';
import { SKILLS, SKILL_ALIASES } from './skills';

const ROLE_KEYWORDS = [
  'resume', 'curriculum vitae', 'cv', 'experience', 'summary', 'objective',
  'education', 'projects', 'skills', 'work history', 'employment', 'profile'
];

export function parseEmails(text: string): { all: string[]; best: string | null } {
  const regex = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi;
  const found = Array.from(new Set((text.match(regex) || []).map(s => s.trim())));
  const best = found[0] ?? null;
  return { all: found, best };
}

export function parsePhones(text: string): { all: string[]; best: string | null } {
  // Find sequences that look like phone numbers, then filter by digit count
  const rough = Array.from(
    new Set((text.match(/(?:\+?\d[\d\s().-]{8,}\d)/g) || []).map(s => s.trim()))
  );
  const normalized = rough
    .map(s => s.replace(/[^\d+]/g, ''))
    .filter(s => {
      const digits = s.replace(/\D/g, '');
      return digits.length >= 10 && digits.length <= 15;
    });

  // Prefer numbers starting with + or with 10-12 digits
  const ranked = [...normalized].sort((a, b) => {
    const score = (v: string) => (v.startsWith('+') ? 2 : 0) + (v.replace(/\D/g, '').length >= 10 ? 1 : 0);
    return score(b) - score(a);
  });

  const bestRaw = ranked[0] ?? null;
  // Pretty format: add spaces for readability (basic)
  const best = bestRaw
    ? bestRaw.replace(/^(\+\d{1,3})?(\d{3})(\d{3})(\d{4,})$/, (_m, c, a, b, d) => [c, a, b, d].filter(Boolean).join(' '))
    : null;

  return { all: normalized, best };
}

function isLikelyNameLine(line: string): boolean {
  const cleaned = line.trim();
  if (!cleaned) return false;
  const low = cleaned.toLowerCase();
  if (ROLE_KEYWORDS.some(k => low.includes(k))) return false;
  // 2-5 words, mostly letters
  const words = cleaned.split(/\s+/);
  if (words.length < 1 || words.length > 6) return false;
  const alphaRatio = cleaned.replace(/[^a-z]/gi, '').length / cleaned.length;
  return alphaRatio > 0.6;
}

function titleCase(s: string): string {
  return s
    .toLowerCase()
    .split(/[\s\-]+/)
    .map(w => w ? w[0].toUpperCase() + w.slice(1) : '')
    .join(' ');
}

export function parseName(text: string, emailBest?: string | null): string | null {
  // Use top-of-document lines first
  const lines = text.split(/\r?\n/).map(l => l.replace(/\u00A0/g, ' ').trim());
  const top = lines.filter(l => l).slice(0, 10);

  const candidate = top.find(isLikelyNameLine);
  if (candidate) {
    const c = candidate.trim();
    const isAllCaps = c === c.toUpperCase();
    return isAllCaps ? titleCase(c) : c;
  }

  // Fallback: derive from email local-part
  if (emailBest) {
    const local = emailBest.split('@')[0];
    const parts = local.split(/[._-]+/).filter(Boolean);
    if (parts.length >= 1) {
      return titleCase(parts.slice(0, 3).join(' '));
    }
  }
  return null;
}

export function parseSkills(text: string): string[] {
  const norm = text.toLowerCase().replace(/[•|·]/g, ' ');
  const tokens = new Set(
    norm.split(/[^a-z0-9+.#]+/).filter(Boolean)
  );

  const results = new Set<string>();

  // Exact matches from dictionary
  for (const skill of SKILLS) {
    const key = skill.toLowerCase();
    if (tokens.has(key)) results.add(skill);
  }

  // Alias normalization
  for (const [alias, canonical] of Object.entries(SKILL_ALIASES)) {
    if (tokens.has(alias.toLowerCase())) {
      results.add(canonical);
    }
  }

  // Common multi-word phrases
  const phrases = [
    'tailwind css', 'machine learning', 'data analysis', 'unit testing',
    'rest api', 'graphql', 'continuous integration', 'continuous delivery'
  ];
  for (const p of phrases) {
    if (norm.includes(p)) {
      results.add(p.split(' ').map(w => (w.length <= 3 ? w.toUpperCase() : w[0].toUpperCase() + w.slice(1))).join(' '));
    }
  }

  return Array.from(results).sort((a, b) => a.localeCompare(b));
}

export function buildExtractedResume(
  filename: string,
  text: string
): ExtractedResume {
  const { all: allEmails, best: email } = parseEmails(text);
  const { all: allPhones, best: phone } = parsePhones(text);
  const name = parseName(text, email ?? undefined);
  const skills = parseSkills(text);

  return {
    filename,
    name,
    email,
    phone,
    skills,
    meta: {
      allEmails,
      allPhones,
      textLength: text.length,
      pages: 0, // filled by caller if available
    },
  };
}
