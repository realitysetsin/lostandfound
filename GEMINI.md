# School Lost & Found Assistant (GEMINI.md)

## Project Overview
This project is a local-first, AI-driven application designed to simplify the identification and retrieval of lost items in a school setting. It leverages computer vision for automated classification and a local LLM for semantic search capabilities.

### Core Objectives
- **Local-First:** All processing (Vision, LLM, Database) occurs locally with no external cloud dependencies.
- **Automated Classification:** Uses **Florence-2-base** (0.2B) for high-efficiency image attribute extraction (Brand, Model, Color) on M-series hardware.
- **Semantic Search:** Powered by **Sentence-Transformers** (`all-MiniLM-L6-v2`) for local embedding generation and vector similarity matching.

## Technical Architecture
- **Monorepo Structure:**
    - `/backend`: Node.js/Express with TypeScript.
    - `/frontend`: React/Vite with TypeScript and Tailwind CSS v4.
    - `/ai-service`: Python FastAPI for local Vision (Florence-2) and Embeddings (Sentence-Transformers). Runs locally for Apple Silicon (MPS) acceleration.
- **Database:** MongoDB (Containerized via Docker).
- **Storage:** Local directory at `./data/images`.

## Building and Running
### 1. Infrastructure (Database)
```bash
docker-compose up -d
```
### 2. AI Service (Python)
```bash
cd ai-service
pip install -r requirements.txt
python main.py
```
### 3. Backend
```bash
cd backend
npm install
npm run dev
```
### 4. Frontend
```bash
cd frontend
npm install
npm run dev
```
*Note: First run will download model weights (~600MB total).*

## Development Conventions
- **TypeScript:** Use strict typing and interfaces for data models.
- **Tailwind v4:** No separate config file; use `@import "tailwindcss";` in CSS.
- **Local AI:** Optimized for Apple Silicon (MPS). Vision via `transformers`, Search via `sentence-transformers`.
- **Surgical Updates:** Focus changes on specific features; maintain monorepo isolation.

## Key Files
- `requirements.md`: Product Requirements Document.
- `.gemini/tasks.md`: Active task tracking (Phase 2 Complete).
- `docker-compose.yml`: Orchestration for MongoDB and AI Service.
