# ANTECEDENTES_ENTORNO_REMOTO.md

## Contexto de Migración
Este proyecto fue desarrollado inicialmente en entorno local Windows dentro de Google Drive (`landing vulca/Landing Page W Gestion Inmobiliaria - V2 Avanzada`) y sincronizado a GitHub.

## Inventario de Entorno Detectado al Migrar (2026-12-19)
- **Repositorio remoto:** `https://github.com/brau450unab/w-gestion-inmobiliaria-v2-avanzada.git` (`main`).
- **Cuenta GCP activa en origen:** `automatizable@gmail.com`.
- **Proyecto GCP por defecto en origen:** `gen-lang-client-0862587160` (`CORDANO PMS V1`) — **no usar para W Gestión Inmobiliaria** salvo indicación explícita; seleccionar o crear un proyecto GCP dedicado al desplegar.
- **APIs requeridas para Cloud Run:** `run.googleapis.com`, `cloudbuild.googleapis.com`, `artifactregistry.googleapis.com`.

## Notas Técnicas para el Entorno Remoto
1. **Rutas:** Todas las referencias antiguas a `C:\Users\BraulioAM\Downloads\landing vulca` han sido descartadas; en el entorno remoto se trabaja exclusivamente con rutas relativas desde la raíz del repositorio.
2. **Puerto:** `Dockerfile` define `ENV PORT=8080` para compatibilidad directa con Cloud Run.
3. **Dependencias:** `package.json` usa `type: "module"`, React 19, Vite 8, Tailwind CSS v4 y `oxfmt`.
