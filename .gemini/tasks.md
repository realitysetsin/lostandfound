# Implementation Tasks: School Lost & Found Assistant

## Phase 1: Infrastructure & Environment Setup
- [x] Initialize monorepo structure: `/backend`, `/frontend`, `/ai-service`, `/data/images`.
- [x] Configure `docker-compose.yml` for MongoDB and AI Service.
- [x] Setup host-mapped volume for image storage (`./data/images`).
- [x] Initialize TypeScript/Node.js configurations for backend and frontend.

## Phase 2: AI Service Development (Python/FastAPI)
- [x] Setup FastAPI boilerplate in `/ai-service`.
- [x] Integrate local Vision Model for attribute extraction (Brand, Model, Color, Size).
- [x] Integrate local LLM/Embedding model for semantic search matching (Sentence-Transformers).
- [x] Create API endpoints for `/analyze` (image), `/embed` (text), and `/match` (query).

## Phase 3: Backend Core (Node.js/TypeScript)
- [x] Setup Express server in `/backend`.
- [x] Implement image upload endpoint using `multer` or similar, saving to mapped volume.
- [x] Define MongoDB schema for `FoundItem` (metadata + image path).
- [x] Implement service layer to call AI service after upload.
- [x] Implement semantic search endpoint that delegates to AI service.

## Phase 4: Frontend Development (React/Tailwind)
- [x] Setup React application with Tailwind CSS in `/frontend`.
- [x] Create "Google-esque" Home Page.
- [x] Build "Add Item" page with drag-and-drop upload and preview.
- [x] Build "Lost" search page with minimalist query input and result gallery.
- [x] Integrate frontend with backend API.

## Phase 5: Integration & Validation
- [ ] Verify end-to-end flow: Upload -> AI Analysis -> Search Retrieval.
- [ ] Ensure local persistence of images and data across container restarts.
- [ ] Performance testing of local inference response times.
