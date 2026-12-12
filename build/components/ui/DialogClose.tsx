type DialogCloseProps = {
  variant?: 'text' | 'icon';
  glyph?: string;
};

export default function DialogClose({ variant = 'text', glyph = '×' }: DialogCloseProps) {
  return (
    <form method="dialog" className="dialog-close-wrap">
      <button type="submit" className="dialog-close" aria-label="Close">
        {variant === 'icon' ? (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        ) : (
          glyph
        )}
      </button>
    </form>
  );
}
