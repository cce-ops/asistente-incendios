# Asistente de Seguridad contra Incendios

Herramienta web estática (HTML/CSS/JS, sin dependencias ni build) para caracterizar un establecimiento o edificio y obtener las exigencias básicas de seguridad en caso de incendio, la documentación mínima y las tablas de referencia.

Cubre el marco estatal principal:

- **RSCIEI** — Reglamento de Seguridad contra Incendios en los Establecimientos Industriales, aprobado por **RD 164/2025** (BOE-A-2025-7190, en vigor 10/05/2025), que deroga y sustituye al RD 2267/2004.
- **RIPCI** — Reglamento de Instalaciones de Protección Contra Incendios, **RD 513/2017**, con las modificaciones introducidas por el RD 164/2025.
- **CTE DB-SI** — Código Técnico de la Edificación, Documento Básico Seguridad en caso de Incendio (RD 314/2006), con las modificaciones del RD 164/2025.

## Uso

- Abre `index.html` con doble clic en el navegador. No requiere instalación ni servidor.
- O activa GitHub Pages (Settings → Pages → Deploy from branch → `main` / root).

## Qué incluye

- **Clasificador industrial**: caracterización según el anexo I del RSCIEI (configuración, superficie, Q<sub>s</sub>, actividad) y cálculo de:
  - nivel de riesgo intrínseco (subniveles 1 a 8, tabla 1.3.1);
  - superficie máxima de sector (tabla 2.1.1) con notas 1.a, 1.b, 2 y 3;
  - ubicaciones no permitidas (sección III del anexo II);
  - resistencia al fuego de sectores (2.1.2), estructura (2.5.1) y separadores (2.2.1);
  - recorridos de evacuación (2.3.1) y número de salidas;
  - dotaciones: extintores (3.4.1 / 3.4.2), BIE (3.5.1), rociadores (7.1.1), control de humos (8.2), hidrantes, columna seca, alumbrado y señalización;
  - documentación mínima (arts. 10, 11 y 13) y excepción del art. 5.2.
- **Clasificador CTE DB-SI**: uso principal, umbral de aplicación, ocupación, sectorización (tabla 1.1), salidas y recorridos (tabla 3.1) y dimensionado (tabla 4.1).
- **Explorador de tablas** con búsqueda.
- **Checklist de documentación** imprimible.
- **Normativa** con enlaces a los textos consolidados.

## Estructura

| Archivo | Contenido |
| --- | --- |
| `index.html` | Estructura y formularios |
| `styles.css` | Estilos responsive e impresión |
| `data.js` | Tablas normativas y catálogos |
| `engine.js` | Motor de cálculo (RSCIEI y DB-SI) |
| `app.js` | Interfaz, render y eventos |

## Ejemplo

Sector de 1.200 m² en nave aislada (tipo B), sobre rasante, con Q<sub>s</sub> = 1.100 MJ/m² y actividad de fabricación:

- NRI **Medio 3** (850 < Q<sub>s</sub> ≤ 1.275).
- Superficie máxima de sector: 7.000 m² (tabla 2.1.1), ×1,25 si la fachada accesible ≥ 50 % del perímetro (8.750 m²), ×2 con rociadores automáticos.
- RF sectores EI 90; estructura R 90.
- Recorridos: 35 m (50 m hasta la salida más próxima con dos salidas).
- Extintores 21 A, uno por cada 400 m² + uno por cada 200 m² en exceso.
- BIE de 25 mm (superficie ≥ 500 m² en tipo B, NRI medio).
- Rociadores no exigibles por umbral (medio en tipo B: ≥ 2.500 m² para fabricación).

## Fuentes

- [RD 164/2025 — RSCIEI (consolidado)](https://boe.es/buscar/act.php?id=BOE-A-2025-7190)
- [RD 513/2017 — RIPCI (consolidado)](https://boe.es/buscar/act.php?id=BOE-A-2017-8491)
- [CTE DB-SI](https://www.codigotecnico.org/cedoc/es/cte/Guias/DB%20SI%202019%20Feb%20pdf/DBSI.pdf)
- [Guía Técnica de Aplicación del RSCIEI](https://industria.gob.es/Calidad-Industrial/seguridadindustrial/instalacionesindustriales/seguridad-incendios/Paginas/RD-164-2025.aspx)

## Aviso

Herramienta de apoyo técnico y didáctico. No sustituye al proyecto firmado por técnico competente, ni a la certificación de la Administración competente. Verifica siempre el texto consolidado vigente y la normativa autonómica o local aplicable.