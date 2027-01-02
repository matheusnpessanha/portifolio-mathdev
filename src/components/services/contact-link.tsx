import { ChatIcon, MailIcon } from "@/components/ui/icons";
import { site } from "@/config/site";

const variants = {
  primary: "bg-cta text-white hover:bg-cta-hover hover:text-white",
  accent: "bg-accent text-day-ink hover:bg-accent-light hover:text-day-ink",
} as const;

const subject = encodeURIComponent("Quero organizar o meu negócio");
const message = encodeURIComponent("Olá, Matheus! Vi o seu site e quero conversar sobre o meu negócio.");

type ContactLinkProps = {
  variant?: keyof typeof variants;
  size?: "md" | "sm";
  /** Texto do botão. Sem ele, diz por onde será a conversa. */
  label?: string;
};

// Abre o WhatsApp quando há número em site.ts; até lá, abre o e-mail.
export function ContactLink({ variant = "primary", size = "md", label }: ContactLinkProps) {
  const whatsapp = site.whatsapp;
  const sizes = size === "md" ? "rounded-xl px-6 py-[15px] text-base" : "rounded-[10px] px-4 py-2.5 text-[15px]";
  return (
    <a
      href={whatsapp ? `https://wa.me/${whatsapp}?text=${message}` : `mailto:${site.email}?subject=${subject}`}
      {...(whatsapp && { target: "_blank", rel: "noopener noreferrer" })}
      className={`inline-flex items-center gap-2.5 font-semibold ${sizes} ${variants[variant]}`}
    >
      {size === "md" && (whatsapp ? <ChatIcon size={20} /> : <MailIcon size={20} />)}
      {label ?? (whatsapp ? "Falar no WhatsApp" : "Falar por e-mail")}
    </a>
  );
}
