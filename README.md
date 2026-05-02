# School Lost & Found Assistant

A local-first, AI-driven application for schools to catalog and search for lost items using Computer Vision and Semantic Search.

## 🚀 Overview

This project provides a "Google-esque" minimalist interface where:
1. **Staff** can upload photos of found items.
2. **AI** automatically classifies the item (brand, color, type).
3. **Users** can search for items using natural language (e.g., "blue metal bottle").

Built with a hybrid stack of Node.js, Python, and MongoDB, running entirely locally.

## 🛠 Project Structure

- **`/frontend`**: React + Vite + TypeScript + Tailwind CSS v4.
- **`/backend`**: Node.js + Express + TypeScript + Mongoose.
- **`/ai-service`**: Python + FastAPI for local model inference.
- **`/data`**: Persistent storage for images and database data.

## 🚦 Quick Start

### Prerequisites
- Docker & Docker Compose (for MongoDB)
- Node.js (v18+)
- Python (3.11+)

### 1. Start Database
```bash
docker-compose up -d
```

### 2. Start AI Service (Local Python)
```bash
cd ai-service
pip install -r requirements.txt
python main.py
```

### 3. Start Backend
```bash
cd backend
npm install
npm run dev
```

### 4. Start Frontend
```bash
cd frontend
npm install
npm run dev
```

## 📈 Status: Phase 1 Complete
- [x] Monorepo structure initialized.
- [x] Docker orchestration for MongoDB and AI Service configured.
- [x] Backend & Frontend boilerplates ready with TypeScript.
- [ ] **Next:** Phase 2 - AI Service development (Vision & LLM integration).

## 📄 Documentation
- [Product Requirements](./requirements.md)
- [Gemini Agent Context](./GEMINI.md)
- [Task Roadmap](./.gemini/tasks.md)
