# School Lost & Found Assistant (GEMINI.md)

## Project Overview
This project is a local-first, AI-driven application designed to simplify the identification and retrieval of lost items in a school setting. It leverages computer vision for automated classification and a local LLM for semantic search capabilities.

### Core Objectives
- **Local-First:** All processing (Vision, LLM, Database) occurs locally with no external cloud dependencies.
- **Automated Classification:** Uses a local vision model to extract attributes (Brand, Model, Color, Size).
- **Semantic Search:** Enables "Google-esque" minimalist search using natural language (e.g., "liquid container" matching "water bottle").

## Technical Architecture
- **Frontend/Backend:** Node.js with TypeScript.
- **AI Service:** Containerized Python service (FastAPI) for Vision and LLM inference.
- **Database:** MongoDB running in a container.
- **Image Storage:** Host-mapped Docker volumes (`./data/images`).

## Building and Running
[TODO: Commands will be updated as the environment is set up]
- **Environment:** `docker-compose up` (once configured)
- **Backend:** `npm run dev` in `/backend`
- **Frontend:** `npm run dev` in `/frontend`
- **AI Service:** `python main.py` in `/ai-service`

## Development Conventions
- **TypeScript:** Use strict typing and interfaces for data models.
- **Surgical Updates:** Focus changes on specific features/files; avoid broad refactoring unless necessary.
- **Validation:** Always verify local inference performance and volume persistence.

## Key Files
- `requirements.md`: Product Requirements Document.
- `.gemini/tasks.md`: Active task tracking and implementation progress.
- `.gemini/architecture.md`: Documentation about all architecture decisions, a description of all tools and libraries used in this project.
- `.gemini/lessons.md`: A supplement to this document to record lessons from AI-assisted workflows.
- `docker-compose.yml`: Local infrastructure orchestration.
