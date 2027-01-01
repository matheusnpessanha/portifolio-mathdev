import type { ReactNode } from "react";

const variants = {
  ok: "text-ok-text bg-ok-bg border-ok-border",
  wip: "text-wip-text bg-wip-bg border-wip-border",
  neutral: "text-body bg-chip border-border-strong",
} as const;

type BadgeProps = {
  variant?: keyof typeof variants;
  dot?: boolean;
  children: ReactNode;
};

export function Badge({ variant = "neutral", dot = false, children }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 self-start rounded-full border px-2.5 py-1 font-mono text-xs ${variants[variant]}`}
    >
      {dot && <span aria-hidden className="size-2 rounded-full bg-ok" />}
      {children}
    </span>
  );
}
