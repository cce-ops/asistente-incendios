/* =========================================================================
   data.js — Tablas normativas
   Fuentes: RD 164/2025 (RSCIEI) BOE-A-2025-7190 · RD 513/2017 (RIPCI)
            RD 314/2006 (CTE) DB-SI, con las modificaciones del RD 164/2025
   ========================================================================= */

/* ---------- Tabla 1.3.1 RSCIEI: nivel de riesgo intrínseco ---------- */
const NRI_TABLA = [
  { nivel: "Bajo", sub: 1, label: "Bajo 1", min: 0,     max: 425,    txt: "Qs ≤ 425" },
  { nivel: "Bajo", sub: 2, label: "Bajo 2", min: 425,   max: 850,    txt: "425 < Qs ≤ 850" },
  { nivel: "Medio", sub: 3, label: "Medio 3", min: 850,  max: 1275,   txt: "850 < Qs ≤ 1.275" },
  { nivel: "Medio", sub: 4, label: "Medio 4", min: 1275, max: 1700,   txt: "1.275 < Qs ≤ 1.700" },
  { nivel: "Medio", sub: 5, label: "Medio 5", min: 1700, max: 3400,   txt: "1.700 < Qs ≤ 3.400" },
  { nivel: "Alto", sub: 6, label: "Alto 6", min: 3400,  max: 6800,    txt: "3.400 < Qs ≤ 6.800" },
  { nivel: "Alto", sub: 7, label: "Alto 7", min: 6800,  max: 13600,   txt: "6.800 < Qs ≤ 13.600" },
  { nivel: "Alto", sub: 8, label: "Alto 8", min: 13600, max: Infinity, txt: "Qs > 13.600" }
];

/* ---------- Tabla 2.1.1 RSCIEI: superficie máxima de sector (m²) ----------
   claves: B1 B2 M3 M4 M5 A6 A7 A8
   valores: número | "NO" (no admitido) | "SINL" (sin límite condicionado)     */
const T_2_1_1 = {
  AV: { B1: 2000, B2: 1000, M3: 500,  M4: 400,  M5: 300,  A6: "NO", A7: "NO", A8: "NO" },
  AH: { B1: 6000, B2: 4000, M3: 3500, M4: 3000, M5: 2500, A6: 2000, A7: 1500, A8: "NO" },
  B:  { B1: 12000, B2: 8000, M3: 7000, M4: 6000, M5: 5000, A6: 4000, A7: 3000, A8: "NO" },
  C:  { B1: "SINL", B2: 12000, M3: 10000, M4: 8000, M5: 7000, A6: 6000, A7: 5000, A8: 4000 }
};

/* ---------- Tabla 2.1.2 RSCIEI: RF elementos que delimitan sectores ----------
   [bajo rasante, sobre rasante] por configuración                        */
const T_2_1_2 = {
  AV: { Bajo: ["NO", "EI 120"], Medio: ["NO", "EI 120"], Alto: ["NO", "NO"] },
  AH: { Bajo: ["EI 120", "EI 90"], Medio: ["EI 180", "EI 120"], Alto: ["NO", "EI 180"] },
  B:  { Bajo: ["EI 90", "EI 60"],  Medio: ["EI 120", "EI 90"],  Alto: ["EI 180", "EI 120"] },
  C:  { Bajo: ["EI 60", "EI 30"],  Medio: ["EI 90", "EI 60"],   Alto: ["EI 120", "EI 90"] }
};

/* ---------- Tabla 2.5.1 RSCIEI: RF estructura portante principal ----------
   [bajo rasante, sobre rasante] por configuración                        */
const T_2_5_1 = {
  AV: { Bajo: ["NO", "R 120"], Medio: ["NO", "R 120"], Alto: ["NO", "NO"] },
  AH: { Bajo: ["R 120", "R 90"], Medio: ["R 180", "R 120"], Alto: ["NO", "R 180"] },
  B:  { Bajo: ["R 90", "R 60"],  Medio: ["R 120", "R 90"],  Alto: ["R 180", "R 120"] },
  C:  { Bajo: ["R 60", "R 30"],  Medio: ["R 90", "R 60"],   Alto: ["R 120", "R 90"] }
};

/* ---------- Tabla 2.3.1 RSCIEI: recorridos de evacuación (m) ----------
   [una salida, sin alternativa, salida más próxima con 2+ salidas]        */
const T_2_3_1 = {
  Bajo:  { una: 50, sinAlt: 50, dos: 65 },
  Medio: { una: 35, sinAlt: 35, dos: 50 },
  Alto:  { una: 20, sinAlt: 20, dos: 35 }
};

/* ---------- Tabla 3.4.1 RSCIEI: dotación de extintores clase A ---------- */
const T_3_4_1 = {
  Bajo:  { eficacia: "21 A", base: 600 },
  Medio: { eficacia: "21 A", base: 400 },
  Alto:  { eficacia: "34 A", base: 300 }
};

/* ---------- Tabla 3.4.2 RSCIEI: dotación de extintores clase B ---------- */
const T_3_4_2 = [
  { vmax: 20,  eficacia: "113 B" },
  { vmax: 50,  eficacia: "113 B" },
  { vmax: 100, eficacia: "144 B" },
  { vmax: 200, eficacia: "233 B" }
];

/* ---------- Tabla 3.5.1 RSCIEI: tipo de BIE ---------- */
const T_3_5_1 = { Bajo: "25 mm", Medio: "25 mm", Alto: "45 mm" };

/* ---------- Tabla 2.2.1 RSCIEI: separadores con otros establecimientos ---------- */
const T_2_2_1 = { Bajo: "EI 120", Medio: "EI 180", Alto: "EI 240" };

/* ---------- Tabla 2.1.4 RSCIEI: reacción al fuego ---------- */
const T_2_1_4 = [
  ["Zonas ocupables, en general", "C-s2,d0", "CFL-s1"],
  ["Pasillos y escaleras protegidos", "B-s1,d0", "CFL-s1"],
  ["Aparcamientos y sectores de NRI alto", "B-s1,d0", "BFL-s1"],
  ["Espacios ocultos no estancos", "B-s3,d0", "BFL-s2"]
];

/* =======================================================================
   CTE DB-SI
   ======================================================================= */

/* Tabla 1.1 DB-SI: usos, umbral de aplicación y superficie máx. de sector */
const CTE_USOS = [
  { id: "residencial", nombre: "Residencial Vivienda", umbral: "Todos los edificios", sector: 2500, densidad: 20, densTxt: "20 m²/persona (plantas de vivienda)" },
  { id: "administrativo", nombre: "Administrativo", umbral: "Superficie construida &gt; 2.000 m²", sector: 2500, densidad: 10, densTxt: "10 m²/persona en oficinas; 2 m²/persona en vestíbulos de uso público" },
  { id: "docente", nombre: "Docente", umbral: "Superficie construida &gt; 2.000 m²", sector: 4000, densidad: 10, densTxt: "10 m²/persona (conjunto de la planta o edificio)" },
  { id: "comercial", nombre: "Comercial", umbral: "Superficie construida &gt; 500 m²", sector: 2500, densidad: 2, densTxt: "2 m²/persona en zonas generales de uso público" },
  { id: "publica", nombre: "Pública concurrencia", umbral: "Superficie construida &gt; 500 m²", sector: 2500, densidad: 1, densTxt: "1 m²/persona en salones de uso múltiple" },
  { id: "hospitalario", nombre: "Residencial sanitario / Hospitalario", umbral: "Todos los edificios", sector: 1500, densidad: 5, densTxt: "Zonas de hospitalización según plan de emergencia; 5 m²/persona en zonas de personal" },
  { id: "aparcamiento", nombre: "Aparcamiento", umbral: "Superficie construida &gt; 500 m²", sector: 10000, densidad: 40, densTxt: "40 m²/plaza (o 15 m²/plaza vinculado a actividad con horarios)" },
  { id: "almacen", nombre: "Almacén (uso almacén DB-SI)", umbral: "Según RSCIEI (Q<sub>T</sub> ≥ 3·10⁶ MJ o altura de almacenamiento &gt; 3 m)", sector: null, densidad: null, densTxt: "Con caracterización RSCIEI (Anexo I)" }
];

/* Tabla 2.1 DB-SI (densidades de ocupación), extracto operativo */
const CTE_DENSIDADES = [
  ["Residencial Vivienda", "Plantas de vivienda", "20 m²/pers."],
  ["Residencial Público", "Zonas de alojamiento", "20 m²/pers."],
  ["Pública concurrencia", "Salones de uso múltiple", "1 m²/pers."],
  ["Pública concurrencia", "Vestíbulos generales y zonas de uso público (sótano, baja, entreplanta)", "2 m²/pers."],
  ["Aparcamiento", "Vinculado a actividad con horarios (comercial, espectáculos, oficina)", "15 m²/plaza"],
  ["Aparcamiento", "Otros casos, incluidos transportes de personas y mercancías", "40 m²/plaza"],
  ["Administrativo", "Plantas o zonas de oficinas", "10 m²/pers."],
  ["Administrativo", "Vestíbulos generales y zonas de uso público", "2 m²/pers."],
  ["Docente", "Conjunto de la planta o del edificio", "10 m²/pers."],
  ["Docente", "Aulas (excepto escuelas infantiles)", "10 m²/pers."],
  ["Docente", "Aulas de escuelas infantiles y salas de lectura", "5 m²/pers."],
  ["Hospitalario", "Plantas de hospitalización (camas)", "5 m²/cama"],
  ["Cualquiera", "Salas de máquinas, aseos de planta, locales de limpieza", "Ocupación nula"]
];

/* Tabla 3.1 DB-SI: salidas y recorridos */
const CTE_T_3_1 = [
  ["1 salida de planta", "Ocupación ≤ 100 personas (500 en salida de edificio de viviendas) y recorrido ≤ 25 m (35 m en aparcamiento; 50 m si salida directa al exterior con ≤ 25 personas). Altura de evacuación descendente ≤ 28 m (o 2.ª planta en Residencial Público; 10 m ascendente)."],
  ["2 o más salidas", "Recorrido hasta alguna salida ≤ 50 m (35 m en zonas con ocupantes durmiendo, hospitalización/UCI y escuelas infantiles/primaria; 75 m en espacios al aire libre). Recorrido sin alternativa: el de una sola salida. Altura descendente que obligue a más de una salida o &gt; 50 personas salvando &gt; 2 m en ascendente ⇒ dos escaleras distintas."]
];

/* Tabla 4.1 DB-SI: dimensionado de la evacuación */
const CTE_T_4_1 = [
  ["Puertas y pasos", "A ≥ P/200 ≥ 0,80 m. Hoja de puerta ≥ 0,60 m y ≤ 1,23 m."],
  ["Pasillos y rampas", "A ≥ P/200 ≥ 1,00 m."],
  ["Escaleras no protegidas (descendente)", "A ≥ P/160."],
  ["Escaleras no protegidas (ascendente)", "A ≥ P/(160 − 10h), h = altura de evacuación ascendente (m)."],
  ["Escaleras protegidas", "E ≤ 3S + 160·A_S."],
  ["Pasillos protegidos", "P ≤ 3S + 200·A."],
  ["Zonas al aire libre", "Pasos y rampas A ≥ P/600; escaleras A ≥ P/480."]
];

/* =======================================================================
   Catálogo de tablas para el explorador
   ======================================================================= */
const TABLAS = [
  {
    id: "1.3.1", norma: "RSCIEI · Anexo I",
    titulo: "Tabla 1.3.1 — Nivel de riesgo intrínseco según Qs",
    cab: ["Nivel", "Subnivel", "Densidad de carga de fuego Qs (MJ/m²)"],
    filas: NRI_TABLA.map(r => [r.nivel, r.sub, r.txt]),
    notas: ["El NRI se subclasifica de 1 a 8. Qs se calcula según los apartados 3.2.1 a 3.2.4 del anexo I."]
  },
  {
    id: "2.1.1", norma: "RSCIEI · Anexo II",
    titulo: "Tabla 2.1.1 — Máxima superficie construida admisible de cada sector de incendio (m²)",
    cab: ["NRI", "Tipo AV", "Tipo AH", "Tipo B", "Tipo C"],
    filas: ["B1", "B2", "M3", "M4", "M5", "A6", "A7", "A8"].map(k => {
      const lab = ({ B1: "Bajo 1", B2: "Bajo 2", M3: "Medio 3", M4: "Medio 4", M5: "Medio 5", A6: "Alto 6", A7: "Alto 7", A8: "Alto 8" })[k];
      return [lab, T_2_1_1.AV[k], T_2_1_1.AH[k], T_2_1_1.B[k], T_2_1_1.C[k]].map(v => v === "SINL" ? "Sin límite (nota 4)" : v === "NO" ? "No admitido" : String(v));
    }),
    notas: [
      "Nota 1.a/1.b: en planta bajo rasante, 400 m² para Bajo 1 y Bajo 2; el resto de valores se divide por dos.",
      "Nota 2: fachada accesible ≥ 50 % del perímetro ⇒ ×1,25.",
      "Nota 3: rociadores automáticos cubriendo todo el sector ⇒ ×2. Notas 2 y 3 acumulables (×2,5).",
      "Nota 4: tipo C sin límite si hay sistema fijo automático y &gt; 10 m libres a otros establecimientos.",
      "Nota 5: excepciones para riesgo alto en AV y riesgo alto 8 en AH/B (almacenamiento exclusivo, ≤ 100 m² ampliable)."
    ]
  },
  {
    id: "2.1.2", norma: "RSCIEI · Anexo II",
    titulo: "Tabla 2.1.2 — Resistencia al fuego de los elementos que delimitan sectores de incendio",
    cab: ["NRI", "AV sótano", "AV sobre rasante", "AH sótano", "AH sobre rasante", "B sótano", "B sobre rasante", "C sótano", "C sobre rasante"],
    filas: ["Bajo", "Medio", "Alto"].flatMap(n => {
      const b = T_2_1_2.AV[n], h = T_2_1_2.AH[n], bb = T_2_1_2.B[n], c = T_2_1_2.C[n];
      return [[n, ...b, ...h, ...bb, ...c].map(v => v === "NO" ? "No admitido" : v)];
    }),
    notas: ["E = integridad, I = aislamiento térmico (minutos). Si hay función portante, REI.",
      "Nota 3: puertas EI2 al menos la mitad de la exigida al elemento (cuarta parte con vestíbulo y dos puertas).",
      "Nota 4: edificios de una planta con cubierta ligera + extinción automática + control de humos: valores reducidos (tabla 2.1.3)."]
  },
  {
    id: "2.5.1", norma: "RSCIEI · Anexo II",
    titulo: "Tabla 2.5.1 — Resistencia al fuego mínima de la estructura portante principal",
    cab: ["NRI", "AV sótano", "AV sobre rasante", "AH sótano", "AH sobre rasante", "B sótano", "B sobre rasante", "C sótano", "C sobre rasante"],
    filas: ["Bajo", "Medio", "Alto"].map(n => [n, ...T_2_5_1.AV[n], ...T_2_5_1.AH[n], ...T_2_5_1.B[n], ...T_2_5_1.C[n]].map(v => v === "NO" ? "No admitido" : v)),
    notas: ["R = capacidad portante (minutos). No aplica a elementos secundarios.",
      "Nota 3: elementos estructurales de escaleras o pasillos protegidos, al menos R 30."]
  },
  {
    id: "2.2.1", norma: "RSCIEI · Anexo II",
    titulo: "Tabla 2.2.1 — Resistencia al fuego de elementos separadores con otros establecimientos",
    cab: ["NRI", "Resistencia"],
    filas: [["Riesgo bajo", "EI 120"], ["Riesgo medio", "EI 180"], ["Riesgo alto", "EI 240"]],
    notas: ["Nota 4: colindante con otro edificio a ≤ 3 m: puede reducirse a los valores de la tabla 2.1.2, mínimo EI 120."]
  },
  {
    id: "2.3.1", norma: "RSCIEI · Anexo II",
    titulo: "Tabla 2.3.1 — Longitud del recorrido de evacuación (m)",
    cab: ["NRI", "Una salida", "Recorrido sin alternativa", "Salida más próxima (2+ salidas)"],
    filas: ["Bajo", "Medio", "Alto"].map(n => [n, T_2_3_1[n].una, T_2_3_1[n].sinAlt, T_2_3_1[n].dos]),
    notas: ["Nota 4: +25 % con extinción automática o con control de humos y calor (no acumulables).",
      "Nota 4.c: hasta +100 %, máximo 90 m, en planta de salida con dos salidas directas y techo ≥ 8 m con extinción automática."]
  },
  {
    id: "3.3.1", norma: "RSCIEI · Anexo III",
    titulo: "Tabla 3.3.1 — Hidrantes para llenado de camiones",
    cab: ["Configuración", "Superficie", "Riesgo bajo", "Riesgo medio", "Riesgo alto"],
    filas: [
      ["AV", "≥ 300 / ≥ 1.000 m²", "No", "Sí", "Sí"],
      ["AH", "≥ 600 / ≥ 1.000 m²", "No", "Sí", "Sí"],
      ["B", "≥ 1.000 / ≥ 2.500 / ≥ 3.500 m²", "No", "Sí", "Sí"],
      ["C", "≥ 2.500 / ≥ 3.500 / ≥ 5.000 m²", "No", "Sí", "Sí"],
      ["D", "≥ 5.000 m²", "Sí", "Sí", "Sí"]
    ],
    notas: ["En todo caso, al menos un hidrante si la superficie total del establecimiento ≥ 5.000 m² salvo NRI bajo 1 en todo.",
      "Situados a < 100 m de entradas principales o fachadas accesibles; presión ≥ 100 kPa, caudal ≥ 500 l/min, autonomía ≥ 60 min."]
  },
  {
    id: "3.4.1", norma: "RSCIEI · Anexo III",
    titulo: "Tabla 3.4.1 — Dotación de extintores portátiles (combustibles clase A)",
    cab: ["NRI", "Eficacia mínima", "Superficie máxima protegida"],
    filas: [
      ["Riesgo bajo", "21 A", "Hasta 600 m² (uno más por cada 200 m² o fracción en exceso)"],
      ["Riesgo medio", "21 A", "Hasta 400 m² (uno más por cada 200 m² o fracción en exceso)"],
      ["Riesgo alto", "34 A", "Hasta 300 m² (uno más por cada 200 m² o fracción en exceso)"]
    ],
    notas: ["Recorrido máximo horizontal hasta un extintor: 15 m (25 m en áreas de incendio tipo D).",
      "Clase A-B: sumar dotaciones de A y B evaluadas por separado. Clase C: reglamentación sectorial."]
  },
  {
    id: "3.4.2", norma: "RSCIEI · Anexo III",
    titulo: "Tabla 3.4.2 — Dotación de extintores portátiles (combustibles clase B)",
    cab: ["Volumen V de líquidos (l)", "Eficacia mínima"],
    filas: T_3_4_2.map(r => [`V ≤ ${r.vmax}`, r.eficacia]),
    notas: ["V > 200 l: añadir extintores móviles sobre ruedas de eficacia mínima II B (1 si ≤ 750 l; 2 si > 750 l)."]
  },
  {
    id: "3.5.1", norma: "RSCIEI · Anexo III",
    titulo: "Tabla 3.5.1 — Tipo de BIE según NRI",
    cab: ["NRI", "Tipo de BIE"],
    filas: [["Riesgo bajo", "25 mm"], ["Riesgo medio", "25 mm"], ["Riesgo alto", "45 mm"]],
    notas: ["Se admiten BIE de 25 mm con toma adicional de 45 mm, dimensionando para ambos tipos."]
  },
  {
    id: "3.5", norma: "RSCIEI · Anexo III, apartado 5.1",
    titulo: "Bocas de incendio equipadas — umbrales de instalación",
    cab: ["Configuración", "Condición"],
    filas: [
      ["AV", "Sectores ≥ 300 m²"],
      ["AH / B", "NRI medio ≥ 500 m²; NRI alto ≥ 200 m²"],
      ["C", "NRI medio ≥ 1.000 m²; NRI alto ≥ 500 m²"],
      ["D", "NRI alto ≥ 5.000 m² (superficie conjunta de áreas adyacentes)"]
    ],
    notas: ["Excepción: almacenamientos operados automáticamente sin acceso de personas.",
      "En locales de equipos eléctricos/electrónicos: BIE exterior o exención con extinción automática."]
  },
  {
    id: "7.1.1", norma: "RSCIEI · Anexo III",
    titulo: "Rociadores automáticos — umbrales de instalación",
    cab: ["Configuración", "Fabricación", "Almacenamiento"],
    filas: [
      ["AV", "NRI medio ≥ 500 m²", "NRI medio ≥ 300 m²"],
      ["AH", "NRI medio ≥ 1.500 m²; alto ≥ 750 m²", "NRI medio ≥ 1.000 m²; alto ≥ 600 m²"],
      ["B", "NRI medio ≥ 2.500 m²; alto ≥ 1.000 m²", "NRI medio ≥ 1.500 m²; alto ≥ 800 m²"],
      ["C", "NRI medio ≥ 3.500 m²; alto ≥ 2.000 m²", "NRI medio ≥ 2.000 m²; alto ≥ 1.000 m²"]
    ],
    notas: ["Si coexisten fabricación y almacenamiento: Σ(S/S_umbral) ≥ 1.",
      "Pueden sustituirse por otros sistemas fijos automáticos del RIPCI con nivel de seguridad equivalente."]
  },
  {
    id: "8.2", norma: "RSCIEI · Anexo III",
    titulo: "Control de humos y de calor — umbrales de instalación",
    cab: ["Actividad", "NRI medio", "NRI alto"],
    filas: [["Fabricación", "≥ 2.000 m²", "≥ 1.000 m²"], ["Almacenamiento", "≥ 1.000 m²", "≥ 800 m²"]],
    notas: ["Criterio mixto: Σ(S/S_umbral) ≥ 1. Alternativa simplificada: huecos de ventilación (0,5 m² aerodinámicos por 200/150/100 m² según caso)."]
  },
  {
    id: "DBSI-1.1", norma: "CTE DB-SI 1",
    titulo: "Tabla 1.1 — Compartimentación en sectores de incendio",
    cab: ["Uso", "Condición"],
    filas: [
      ["General", "Todo establecimiento constituye sector diferenciado, salvo vivienda con superficie ≤ 500 m² y uso docente/administrativo/residencial público"],
      ["Residencial Vivienda", "Sector ≤ 2.500 m²"],
      ["Administrativo", "Sector ≤ 2.500 m²"],
      ["Comercial", "Sector ≤ 2.500 m² (10.000 m² en centro comercial íntegramente protegido y altura ≤ 10 m)"],
      ["Residencial Público", "Sector ≤ 2.500 m²"],
      ["Docente", "≤ 4.000 m² si más de una planta; sin límite en una sola planta"],
      ["Hospitalario", "Plantas de hospitalización/UCI en ≥ 2 sectores ≤ 1.500 m²; resto ≤ 2.500 m²"],
      ["Pública Concurrencia", "Sector ≤ 2.500 m² (excepciones para salas de espectáculos con EI 120)"],
      ["Aparcamiento", "Sector diferenciado si se integra con otros usos; robotizados ≤ 10.000 m³"]
    ],
    notas: ["Zonas subsidiarias de uso distinto: sector si superan 500 m² (250 m² si el uso principal es Almacén), 100 m² en aparcamiento, 500 personas en pública concurrencia.",
      "La superficie de sector puede duplicarse con instalación automática de extinción."]
  },
  {
    id: "DBSI-3.1", norma: "CTE DB-SI 3",
    titulo: "Tabla 3.1 — Salidas de planta y recorridos de evacuación",
    cab: ["Salidas", "Condiciones"],
    filas: CTE_T_3_1,
    notas: ["Longitudes +25 % con instalación automática de extinción.",
      "Dimensionado: puertas A ≥ P/200 ≥ 0,80 m; pasillos A ≥ P/200 ≥ 1,00 m; escaleras A ≥ P/160."]
  },
  {
    id: "DBSI-2.1", norma: "CTE DB-SI 3",
    titulo: "Tabla 2.1 — Densidades de ocupación (extracto)",
    cab: ["Uso", "Zona / actividad", "Densidad"],
    filas: CTE_DENSIDADES
  }
];

/* =======================================================================
   Documentación
   ======================================================================= */
const DOC_GRUPOS = [
  {
    grupo: "A. Proyecto y documentación técnica (RSCIEI)",
    items: [
      "Proyecto de seguridad contra incendios firmado por técnico competente (art. 10)",
      "Memoria técnica (sustituye al proyecto si < 300 m², todo NRI bajo y sin técnicas equivalentes) — art. 10.4",
      "Caracterización del establecimiento: configuración, sectores/áreas de incendio y NRI (anexo I)",
      "Cálculo justificativo de Qs por sector o área de incendio (anexo I, apartado 3.2)",
      "Justificación de soluciones de seguridad equivalente / diseño prestacional, con informe de tercero (art. 10.3)",
      "Justificación de adaptaciones razonables con informe previo de organismo de control (art. 5.3)",
      "Memoria técnica del art. 5.2 si Qs ≤ 42 MJ/m² y superficie ≤ 120 m²"
    ]
  },
  {
    grupo: "B. Puesta en servicio (art. 11)",
    items: [
      "Comunicación de puesta en servicio ante el órgano competente en industria de la CCAA",
      "Certificado de técnico competente: adecuación al proyecto, nº de sectores y NRI, comprobaciones art. 9.4",
      "Acta de inspección inicial de organismo de control (≥ 1.000 m² de NRI medio+alto, o art. 10.3 / 5.3)",
      "Documentación del RIPCI art. 20: certificado de instalador y contrato de mantenimiento",
      "Alternativa: declaración responsable (si la CCAA lo establece)"
    ]
  },
  {
    grupo: "C. Funcionamiento y mantenimiento",
    items: [
      "Contrato de mantenimiento vigente con empresa habilitada (RIPCI)",
      "Registro de operaciones de mantenimiento (tablas I y II del anexo II RIPCI)",
      "Plan de autoprotección, si resulta exigible (RD 393/2007)",
      "Formación e información a ocupantes sobre actuación en caso de incendio",
      "Registro de modificaciones no significativas a disposición de la Administración"
    ]
  },
  {
    grupo: "D. Inspecciones",
    items: [
      "Inspección periódica del establecimiento por organismo de control, al menos cada 5 años (art. 13)",
      "Acta de la última inspección periódica firmada y a disposición del órgano competente",
      "Inspecciones de instalaciones de protección activa según RIPCI (art. 22)"
    ]
  },
  {
    grupo: "E. Edificación (CTE DB-SI)",
    items: [
      "Justificación de sectorización, ocupación y medios de evacuación (SI 1 y SI 3)",
      "Cálculo de ocupación y dimensionado de salidas, pasillos y escaleras (SI 3, tablas 2.1, 3.1 y 4.1)",
      "Dotación de extintores y alumbrado de emergencia (SI 4 / DB-SUA 4)",
      "Marcado CE y documentación de productos de construcción (Reglamento UE 2024/3110)"
    ]
  }
];

/* =======================================================================
   Normativa
   ======================================================================= */
const NORMAS = [
  { t: "Real Decreto 164/2025 — RSCIEI (texto consolidado)", u: "https://boe.es/buscar/act.php?id=BOE-A-2025-7190" },
  { t: "Real Decreto 513/2017 — RIPCI (texto consolidado)", u: "https://boe.es/buscar/act.php?id=BOE-A-2017-8491" },
  { t: "CTE DB-SI — Seguridad en caso de incendio", u: "https://www.codigotecnico.org/cedoc/es/cte/Guias/DB%20SI%202019%20Feb%20pdf/DBSI.pdf" },
  { t: "Guía Técnica de Aplicación del RSCIEI (v2, junio 2026)", u: "https://industria.gob.es/Calidad-Industrial/seguridadindustrial/instalacionesindustriales/seguridad-incendios/Documents/v2%20Guia%20RSCIEI%202025.pdf" },
  { t: "Guía de soluciones técnicas alternativas RIPCI / RSCIEI", u: "https://industria.gob.es/Calidad-Industrial/seguridadindustrial/instalacionesindustriales/seguridad-incendios/Documents/Guia-soluciones-alternativas_RIPCI_RSCIEI.pdf" },
  { t: "Área de Seguridad Industrial — Ministerio de Industria", u: "https://industria.gob.es/Calidad-Industrial/seguridadindustrial/instalacionesindustriales/seguridad-incendios/Paginas/RD-164-2025.aspx" }
];