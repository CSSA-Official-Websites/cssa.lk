import type { MouseEventHandler } from 'react';

type ExpandButtonProps = {
  label: string;
  hasPopup?: boolean;
  href?: string;
  onClick?: MouseEventHandler<HTMLButtonElement>;
};

function RedirectIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}

export default function ExpandButton({ label, hasPopup = false, href, onClick }: ExpandButtonProps) {
  if (href) {
    return (
      <a className="expand-btn" href={href} aria-label={label}>
        <RedirectIcon />
      </a>
    );
  }

  return (
    <button
      type="button"
      className="expand-btn"
      aria-label={label}
      aria-haspopup={hasPopup ? 'dialog' : undefined}
      onClick={onClick}
    >
      <RedirectIcon />
    </button>
  );
}
