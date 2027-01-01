import type { ComponentProps } from "react";

export function Card({ className = "", ...props }: ComponentProps<"article">) {
  return <article className={`rounded-2xl border border-border bg-surface ${className}`} {...props} />;
}
