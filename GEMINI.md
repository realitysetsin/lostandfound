# School Lost & Found Assistant (GEMINI.md)

## Project Overview
This project is a local-first, AI-driven application designed to simplify the identification and retrieval of lost items in a school setting. It leverages computer vision for automated classification and a local LLM for semantic search capabilities.

### Core Objectives
- **Local-First:** All processing (Vision, LLM, Database) occurs locally with no external cloud dependencies.
- **Automated Classification:** Uses a local vision model to extract attributes (Brand, Model, Color, Size).
- **Semantic Search:** Enables "Google-esque" minimalist search using natural language (e.g., "liquid container" matching "water bottle").

## Technical Architecture
- **Monorepo Structure:**
    - `/backend`: Node.js/Express with TypeScript.
    - `/frontend`: React/Vite with TypeScript and Tailwind CSS v4.
    - `/ai-service`: Python FastAPI for local Vision and LLM inference.
- **Database:** MongoDB (Containerized).
- **Storage:** Host-mapped volumes for images at `./data/images`.

## Building and Running
### 1. Infrastructure (Database & AI Service)
```bash
docker-compose up -d
```
### 2. Backend
```bash
cd backend
npm install
npm run dev
```
### 3. Frontend
```bash
cd frontend
npm install
npm run dev
```

## Development Conventions
- **TypeScript:** Use strict typing and interfaces for data models.
- **Tailwind v4:** No separate config file; use `@import "tailwindcss";` in CSS.
- **Local AI:** Ensure models are loaded within the `ai-service` container; avoid external API calls.
- **Surgical Updates:** Focus changes on specific features; maintain monorepo isolation.

## Key Files
- `requirements.md`: Product Requirements Document.
- `.gemini/tasks.md`: Active task tracking (Phase 1 Complete).
- `docker-compose.yml`: Orchestration for MongoDB and AI Service.
