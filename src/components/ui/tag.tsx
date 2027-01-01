export function Tag({ children }: { children: string }) {
  return (
    <span className="rounded-md border border-border-strong bg-chip px-2 py-1 font-mono text-xs text-chip-text">
      {children}
    </span>
  );
}
