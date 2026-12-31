const COMPONENTS_URL = "https://zljs.vercel.app";

export const Header = () => {
  return (
    <header className="flex items-center justify-between px-6 h-12 bg-zl-surface border-b border-zl-border shrink-0">
      <div className="flex items-center gap-2">
        <span className="text-base font-bold text-zl-text tracking-tight">
          zljs
        </span>
        <span className="text-sm font-medium text-zl-primary">Agent</span>
      </div>
      <a
        href={COMPONENTS_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-sm text-xs text-zl-primary underline underline-offset-2 hover:text-zl-primary-strong hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
      >
        Powered by zljs Framework
      </a>
    </header>
  );
};
