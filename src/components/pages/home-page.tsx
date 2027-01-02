import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { Lab } from "@/components/sections/lab";
import { Projects } from "@/components/sections/projects";
import { Stack } from "@/components/sections/stack";
import type { Locale } from "@/config/i18n";

export function HomePage({ lang }: { lang: Locale }) {
  return (
    <>
      <Hero lang={lang} />
      <Projects lang={lang} />
      <Lab lang={lang} />
      <Stack lang={lang} />
      <Experience lang={lang} />
      <Contact lang={lang} />
    </>
  );
}
