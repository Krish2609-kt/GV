import React from 'react';

export function Card(props: React.PropsWithChildren<{ className?: string; }>) {
  return <div className={`card ${props.className ?? ''}`}>{props.children}</div>;
}

export function CardHeader(props: React.PropsWithChildren<{ className?: string; }>) {
  return <div className={`card-header ${props.className ?? ''}`}>{props.children}</div>;
}

export function CardBody(props: React.PropsWithChildren<{ className?: string; }>) {
  return <div className={`card-body ${props.className ?? ''}`}>{props.children}</div>;
}

export function Button(
  props: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'ghost' }
) {
  const { className, variant = 'primary', ...rest } = props;
  return <button className={`btn ${variant === 'primary' ? 'btn-primary' : 'btn-ghost'} ${className ?? ''}`} {...rest} />;
}

export function Badge(props: React.PropsWithChildren<{ className?: string }>) {
  return <span className={`badge ${props.className ?? ''}`}>{props.children}</span>;
}

/** Simple icon set (inline SVGs to avoid extra deps) */
export const Icons = {
  pdf: (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path fill="currentColor" d="M14 2H6a2 2 0 0 0-2 2v16c0 1.1.9 2 2 2h12a2 2 0 0 0 2-2V8zm0 2l4 4h-4zM8.8 17H8v-4h1.6c.9 0 1.6.7 1.6 1.6S10.5 17 9.6 17H8.8zm0-3.1v2.2h.8c.6 0 1.1-.5 1.1-1.1s-.5-1.1-1.1-1.1zm6.2 3.1h-1.2V13h1.2c.9 0 1.6.7 1.6 1.6s-.7 1.6-1.6 1.6zm0-2.3h-.5v1.7h.5c.5 0 .9-.4.9-.9s-.4-.8-.9-.8zM10 13H9v4h1z"/>
    </svg>
  ),
  upload: (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path fill="currentColor" d="M5 20h14a1 1 0 0 0 1-1v-6h-2v5H6v-5H4v6a1 1 0 0 0 1 1zm7-16l-5 5h3v4h4v-4h3l-5-5z"/>
    </svg>
  ),
  check: (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path fill="currentColor" d="M9 16.2l-3.5-3.5L4 14.2l5 5 11-11-1.5-1.5z"/>
    </svg>
  ),
  spinner: (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" {...props}>
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" opacity="0.25"/>
      <path d="M22 12a10 10 0 0 1-10 10" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round">
        <animateTransform attributeName="transform" type="rotate" dur="0.8s" from="0 12 12" to="360 12 12" repeatCount="indefinite"/>
      </path>
    </svg>
  ),
};
