import type { ComponentProps } from "react";

// Seção com âncora do menu. scroll-mt compensa o espaço ao pular pela âncora.
export function Section({ className = "", ...props }: ComponentProps<"section">) {
  return (
    <section
      className={`mx-auto w-full max-w-[1200px] scroll-mt-6 px-5 py-12 sm:px-8 sm:py-16 ${className}`}
      {...props}
    />
  );
}
