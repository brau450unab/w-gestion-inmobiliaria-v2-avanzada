# W Gestión Inmobiliaria - Versión 2 (Avanzada)

Aplicación web de **W Gestión Inmobiliaria** (arquitectura híbrida: servidor Node.js ESM `server.js` + páginas HTML estáticas/interactivas + módulo React/Vite/Tailwind CSS v4 en `src/`).

## Reglas de Trabajo Vigentes

- **Repositorio:** `https://github.com/brau450unab/w-gestion-inmobiliaria-v2-avanzada` (rama `main`).
- **Alcance exclusivo:** Este repositorio corresponde únicamente a **W Gestión Inmobiliaria (V2 Avanzada)**. La versión básica (`checkpoint-1-version-basica`) está congelada y **Vulca Locutin** es un proyecto independiente fuera de este repositorio.
- **Idioma y contexto:** Español de Chile (precios en UF y CLP, comunas/regiones de Chile).
- **Seguridad:** Nunca commitear archivos `.env`, credenciales ni tokens de GitHub/GCP.

## Estructura Real del Proyecto

- `server.js` — Servidor HTTP Node.js (ESM). En producción/Cloud Run escucha en `PORT` (default `8080`; en local `3600` si no se define `PORT`).
- `index.html` / `landing.html` — Landing page principal.
- `servicios.html` — Flujo interactivo de servicios y procedimientos.
- `publicar-propiedad.html` — Publicación pública de propiedades con selectores de Chile, IA copywriter y galería.
- `intranet.html` — Panel de gestión y administración de activos (con login gate).
- `editor.html` — Editor visual minimalista (niveles progresivos de edición y paneles sandwich).
- `data/anuncios.json` — Persistencia local de anuncios/propiedades.
- `assets/` y `backups/` — Recursos multimedia y respaldos HTML.
- `src/` — Código fuente React 19 + TypeScript 5.7 + Tailwind CSS v4 (`vite.config.ts`).
- `Dockerfile`, `.dockerignore`, `.gcloudignore` — Empaquetado para Cloud Run (`node:20-alpine`, puerto `8080`).

## Comandos Principales

- `npm run serve` — Inicia `node server.js`.
- `npm run dev` — Inicia servidor de desarrollo Vite.
- `npm run build` — Compila el bundle de Vite (`vite build`).
- `npm run format` — Formatea con `oxfmt`.
