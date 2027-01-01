import type { ComponentProps } from "react";

const variants = {
  primary: "bg-accent text-bg hover:bg-accent-light hover:text-bg",
  outline: "border border-border-hover text-text hover:border-accent hover:text-ink",
} as const;

type ButtonLinkProps = ComponentProps<"a"> & {
  variant?: keyof typeof variants;
  size?: "md" | "sm";
};

export function ButtonLink({
  variant = "primary",
  size = "md",
  className = "",
  ...props
}: ButtonLinkProps) {
  const sizes = size === "md" ? "px-[22px] py-3.5 text-base rounded-xl" : "px-4 py-2.5 text-sm rounded-[10px]";
  return (
    <a
      className={`inline-flex items-center gap-2 font-semibold transition-colors ${sizes} ${variants[variant]} ${className}`}
      {...props}
    />
  );
}
