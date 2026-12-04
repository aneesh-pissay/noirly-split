export function SplitBusyScreen({ label }: { label: string }) {
  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-background"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <div className="flex flex-col items-center gap-5 px-6">
        <span className="busy-dots font-mono text-4xl font-medium tracking-[0.45em] text-foreground">
          ···
        </span>
        <p className="font-mono text-[0.75rem] text-muted-foreground-foreground">
          {label}
        </p>
      </div>
    </div>
  );
}
