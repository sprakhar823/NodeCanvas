# Nodecanvas - Visual Pipeline Builder

Nodecanvas is a modern, dark-themed visual pipeline builder created using ReactFlow, Zustand, and FastAPI. It allows users to build Directed Acyclic Graphs (DAGs) out of customizable nodes such as LLMs, Data Inputs, and API Requests.

## Features

- **Modern UI**: Glassmorphism aesthetic with a dark theme and Lucide React icons.
- **Node Library**: Includes 9 distinct node types (Input, Output, LLM, Text, Note, API, Condition, Merger, Timer).
- **Backend Validation**: Submits the pipeline to a FastAPI backend that calculates node/edge counts and validates if the pipeline forms a valid Directed Acyclic Graph (DAG) using Kahn's algorithm.

## Getting Started

### Prerequisites
- Node.js (for frontend)
- Python 3.9+ (for backend)

### Running the Frontend
1. Navigate to the `frontend` directory: `cd frontend`
2. Install dependencies: `npm install`
3. Start the dev server: `npm start`
4. The app will be available at `http://localhost:3000`.

### Running the Backend
1. Navigate to the `backend` directory: `cd backend`
2. Install dependencies: `pip install fastapi uvicorn`
3. Start the server: `uvicorn main:app --reload`
4. The API will be available at `http://localhost:8000`.
