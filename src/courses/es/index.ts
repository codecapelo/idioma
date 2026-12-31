import type { Course } from "../types.ts";
import { withScenes } from "../write.ts";
import { medicinaScenes } from "./cenas/medicina.ts";
import { mercadoScenes } from "./cenas/mercado.ts";
import { scenes1 } from "./cenas/secao-1.ts";
import { scenes2 } from "./cenas/secao-2.ts";
import { scenes3 } from "./cenas/secao-3.ts";
import { scenes4 } from "./cenas/secao-4.ts";
import { scenes5 } from "./cenas/secao-5.ts";
import { scenes6 } from "./cenas/secao-6.ts";
import { scenes7 } from "./cenas/secao-7.ts";
import { scenes8 } from "./cenas/secao-8.ts";
import { scenes9 } from "./cenas/secao-9.ts";
import { scenes10 } from "./cenas/secao-10.ts";
import { scenes11 } from "./cenas/secao-11.ts";
import { scenes12 } from "./cenas/secao-12.ts";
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
    withScenes(section1, scenes1),
    withScenes(section2, scenes2),
    withScenes(section3, scenes3),
    withScenes(section4, scenes4),
    withScenes(section5, scenes5),
    withScenes(section6, scenes6),
    withScenes(section7, scenes7),
    withScenes(section8, scenes8),
    withScenes(section9, scenes9),
    withScenes(section10, scenes10),
    withScenes(section11, scenes11),
    withScenes(section12, scenes12),
  ],
  areas: [withScenes(medicine, medicinaScenes), withScenes(market, mercadoScenes)],
  topics: grammar,
};
