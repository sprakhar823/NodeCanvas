# NodeCanvas - Visual Pipeline Builder

NodeCanvas is a modern, dark-themed visual pipeline builder created using ReactFlow, Zustand, and FastAPI. It allows users to intuitively construct Directed Acyclic Graphs (DAGs) out of customizable nodes such as LLMs, Data Inputs, and API Requests.

![NodeCanvas](https://upload.wikimedia.org/wikipedia/commons/1/18/React_Native_Logo.png) *(Illustrative - insert a screenshot placeholder here)*

## 🚀 Features

- **Modern UI**: Sleek, glassmorphism aesthetic with a dark theme and professional Lucide React icons.
- **Node Library**: 9 distinct node types including `Input`, `Output`, `LLM`, `Text`, `Note`, `API Request`, `Condition`, `Merger`, and `Timer`.
- **Backend Validation**: An intelligent FastAPI backend that calculates total node and edge counts and validates if the layout genuinely forms a valid Directed Acyclic Graph (DAG) using Kahn's algorithm.

---

## 🛠 Directory Structure

The repository is split into two halves:
- `frontend/` — The React App powered by ReactFlow, Zustand, and styled heavily with CSS Variables.
- `backend/` — The FastAPI application for the DAG validation logic.

---

## ⚙️ Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v16+)
- [Python](https://www.python.org/) 3.9+

### 1. Running the Frontend
1. Navigate to the frontend directory: 
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the dev server:
   ```bash
   npm start
   ```
4. The application workspace will be available at `http://localhost:3000`.

### 2. Running the Backend
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install the Python dependencies:
   ```bash
   pip install fastapi uvicorn
   ```
3. Start the server:
   ```bash
   uvicorn main:app --reload
   ```
4. The API and its Swagger documentation will be available at `http://localhost:8000/docs`.
