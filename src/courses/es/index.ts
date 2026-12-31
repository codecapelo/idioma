import type { Course } from "../types.ts";
import { grammar } from "./gramatica.ts";
import { medicine } from "./medicina.ts";
import { market } from "./mercado.ts";
import { section1 } from "./secao-1.ts";
import { section2 } from "./secao-2.ts";
import { section3 } from "./secao-3.ts";
import { section4 } from "./secao-4.ts";
import { section5 } from "./secao-5.ts";
import { section6 } from "./secao-6.ts";
import { section7 } from "./secao-7.ts";
import { section8 } from "./secao-8.ts";
import { section9 } from "./secao-9.ts";
import { section10 } from "./secao-10.ts";
import { section11 } from "./secao-11.ts";
import { section12 } from "./secao-12.ts";

export const spanish: Course = {
  id: "es",
  name: "Espanhol",
  voices: ["es-MX", "es-US", "es-419", "es-AR", "es-CO", "es-ES"],
  sections: [
    section1,
    section2,
    section3,
    section4,
    section5,
    section6,
    section7,
    section8,
    section9,
    section10,
    section11,
    section12,
  ],
  areas: [medicine, market],
  topics: grammar,
};
