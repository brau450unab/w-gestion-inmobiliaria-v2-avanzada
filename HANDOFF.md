# HANDOFF.md — Estado de Migración a Antigravity Cloud Environment

## 1. Estado Real Publicado
- **GitHub:** `https://github.com/brau450unab/w-gestion-inmobiliaria-v2-avanzada` (rama `main`).
- **Cloud Run:** Aún **no desplegado** para W Gestión Inmobiliaria. (El proyecto GCP configurado localmente `gen-lang-client-0862587160` corresponde a `CORDANO PMS V1`, donde solo corren `cordano-pms` y `sync-ticket-to-sheets`).
- **Versión más reciente:** La copia local consolidada (2026-10-20 12:26) incluye `Dockerfile`, `.dockerignore`, `.gcloudignore`, `data/anuncios.json`, `editor.html`, `intranet.html` y `apply_intranet_login_gate.js`, siendo más reciente que el último commit previo en `origin/main`.

## 2. Arquitectura y Puntos de Entrada
- **Servidor de producción (`server.js`):** Sirve las vistas HTML (`index.html`, `landing.html`, `servicios.html`, `publicar-propiedad.html`, `intranet.html`, `editor.html`), `assets/`, `data/anuncios.json` y endpoints de editor/autoguardado (`/api/ai/enhance-text`, `/api/developer-request`, `/api/autosave`).
- **Frontend modular (`src/`):** React 19 + Vite 8 + Tailwind CSS v4 + `@figma/astraui-kit`.
- **Contenedor:** `Dockerfile` basado en `node:20-alpine`, expone puerto `8080` y ejecuta `CMD ["node", "server.js"]`.

## 3. Reglas de Negocio y Exclusiones de Alcance
- **V1 congelada:** No modificar `checkpoint-1-version-basica`.
- **Exclusión:** `Vulca Locutin` no forma parte de este repositorio; se migrará en una conversación aparte.
- **Seguridad:** Los scripts `sync_github_*.cjs` de la carpeta padre local contenían un PAT embebido y rutas antiguas (`Downloads/landing vulca`); no se suben a este repo y se recomienda revocar ese token en GitHub.

## 4. Prompt de Arranque para `antigravity.google`
```text
Estoy retomando el proyecto W Gestión Inmobiliaria (V2 Avanzada) en Antigravity Cloud Environment desde el repositorio brau450unab/w-gestion-inmobiliaria-v2-avanzada (rama main).
Lee AGENTS.md, HANDOFF.md y ANTECEDENTES_ENTORNO_REMOTO.md para ponerte al día.
Verifica el estado de git, dependencias (npm install) y el build, y dime qué necesitamos para desplegar en Cloud Run en un proyecto GCP dedicado.
```
