import type { Locale } from "@/config/i18n";
import { cofris as cofrisEn } from "./en/cofris";
import * as homeEn from "./en/home";
import { sollar as sollarEn } from "./en/sollar";
import { ui as uiEn } from "./en/ui";
import { cofris } from "./pt/cofris";
import * as home from "./pt/home";
import { sollar } from "./pt/sollar";
import { ui } from "./pt/ui";

// O português define o formato. Se faltar um campo em inglês, o build acusa.
const pt = { ui, home, sollar, cofris };
export type Content = typeof pt;

const en: Content = { ui: uiEn, home: homeEn, sollar: sollarEn, cofris: cofrisEn };

export const content: Record<Locale, Content> = { pt, en };
