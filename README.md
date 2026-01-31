# Talk to Your Textbooks

A beginner-friendly workshop project that lets you upload a PDF textbook and chat with it using Retrieval-Augmented Generation (RAG).

## Tech Stack

- Frontend: React + Vite
- Backend: FastAPI (Python)
- LLM Framework: LangChain
- Vector Store: In-memory FAISS (no external database)

## Backend

Located in the `backend/` folder.

### Key files

- `backend/main.py` – FastAPI app with:
  - `POST /upload` – upload a PDF, extract text, chunk, embed, and build an in-memory vector store
  - `POST /ask` – ask a question and get an answer grounded in the uploaded PDF
  - `GET /health` – simple health check
- `backend/rag_pipeline.py` – RAG pipeline using LangChain:
  - `PyPDFLoader` for PDF ingestion
  - `RecursiveCharacterTextSplitter` (chunk size ~500, overlap ~50)
  - `OpenAIEmbeddings` for embeddings
  - `FAISS` in-memory vector store
  - `RetrievalQA` chain for question answering
- `backend/requirements.txt` – Python dependencies

### Backend setup

1. Ensure you have Python 3.10+ installed.
2. Install `uv` if you haven’t already (see https://github.com/astral-sh/uv).
3. From the `backend/` directory, install dependencies, for example:

   - With `uv`:
     - `uv pip install -r requirements.txt`

4. Run the FastAPI app (for example):

   - With `uv` + `uvicorn`:
     - `uv run uvicorn main:app --reload --host 0.0.0.0 --port 8000`

5. Set your OpenAI API key before running (for example on Windows PowerShell):

   - `$env:OPENAI_API_KEY = "your-key-here"`

## Frontend

Located in the `frontend/` folder.

### Key files

- `frontend/package.json` – React + Vite scripts and dependencies
- `frontend/vite.config.js` – Vite configuration
- `frontend/index.html` – HTML entry
- `frontend/src/main.jsx` – React entry point
- `frontend/src/App.jsx` – App shell combining upload and chat
- `frontend/src/components/Upload.jsx` – PDF upload form
- `frontend/src/components/ChatBox.jsx` – Chat interface

### Frontend setup

1. From the `frontend/` directory, install dependencies:

   - `npm install`

2. (Optional) Configure the backend URL used by the frontend:

   - By default, the app uses `http://localhost:8000`.
   - To override, create a `.env` file in `frontend/` with:
     - `VITE_API_BASE_URL=http://your-backend-host:8000`

3. Start the dev server:

   - `npm run dev`

4. Open the app in your browser (usually http://localhost:5173).

## Usage

1. Start the FastAPI backend.
2. Start the React dev server.
3. In the web UI:
   - Step 1: Upload a PDF textbook (only stored in memory during the session).
   - Step 2: Ask questions in the chat box. Answers are generated via RAG using the uploaded PDF as context.

## Notes

- The vector store lives only in memory for the lifetime of the backend process.
- This project is designed for workshop use and can be extended with features like:
  - Showing source chunks or page numbers
  - Multiple PDF support
  - Resetting backend state programmatically
  - Deployment to Render/Vercel/other platforms
