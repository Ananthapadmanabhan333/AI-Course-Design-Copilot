# CourseMind AI: Autonomous Course Design Copilot

CourseMind AI is an advanced instructional design platform that helps educators design, evaluate, optimize, and continuously improve university-level courses using Multi-Agent Systems, Knowledge Graphs, RAG, and Learning Analytics.

## Features

- **Autonomous Curriculum Intelligence Engine**: LangGraph-based multi-agent system that collaborates to design comprehensive module structures.
- **Student Cognition Simulator**: A "Digital Twin" powered by mock Bayesian networks that predicts cognitive bottlenecks and student drop-off risks before a course is even deployed.
- **Interactive Graph Viewer**: Uses React Flow to visually map the dependencies between generated concepts, learning outcomes, and modules.
- **Enterprise RAG & Neo4j**: Architecture ready to ground AI reasoning in a pedagogic Knowledge Graph and institutional documents.
- **Modern SaaS Dashboard**: Next.js and Tailwind CSS dark-mode UI for monitoring agents and simulation analytics.

## Technology Stack

- **Frontend**: Next.js 14, React, Tailwind CSS, React Flow
- **Backend**: FastAPI, Python, LangGraph, LangChain
- **Databases**: PostgreSQL (Relational), Neo4j (Knowledge Graph), Pinecone (Vector Store)
- **Deployment**: Docker, Docker Compose

## Local Development

### Prerequisites
- Node.js (v18+)
- Python (3.11+)
- Docker Desktop (Optional, for database services)

### Quick Start (Docker)
To spin up the entire stack (Frontend, Backend, PostgreSQL, Neo4j):
```bash
docker-compose up --build -d
```
- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:8000`

### Manual Start
**1. Frontend:**
```bash
cd frontend
npm install
npm run dev
```

**2. Backend:**
```bash
cd backend
python -m venv venv
source venv/Scripts/activate  # Windows
pip install -r requirements.txt
uvicorn main:app --reload
```
