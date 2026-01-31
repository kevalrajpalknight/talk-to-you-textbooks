import os
import tempfile
from typing import Annotated

from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from rag_pipeline import ask_question as rag_ask_question
from rag_pipeline import build_rag
from dotenv import load_dotenv

load_dotenv()
app = FastAPI(title="Talk to Your Textbooks API")

# Allow local frontend during development
origins = [
    "http://localhost:5173",  # Vite default
    "http://127.0.0.1:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


VECTORSTORE = None


class QuestionRequest(BaseModel):
    question: str


@app.get("/health")
async def health_check():
    return {"status": "ok"}


@app.post("/upload")
async def upload_pdf(file: Annotated[UploadFile, File(...)]):
    if file.content_type != "application/pdf":
        raise HTTPException(status_code=400, detail="Only PDF files are supported.")

    global VECTORSTORE

    try:
        # Save uploaded file to a temporary location for the PDF loader
        suffix = os.path.splitext(file.filename or "uploaded.pdf")[1] or ".pdf"
        with tempfile.NamedTemporaryFile(delete=False, suffix=suffix) as tmp:
            contents = await file.read()
            tmp.write(contents)
            tmp_path = tmp.name

        VECTORSTORE = build_rag(tmp_path)
    except Exception as exc:  # noqa: BLE001
        raise HTTPException(
            status_code=500, detail=f"Failed to process PDF: {exc}"
        ) from exc

    return {"message": "PDF processed successfully"}


@app.post("/ask")
async def ask(payload: QuestionRequest):
    if VECTORSTORE is None:
        raise HTTPException(
            status_code=400,
            detail="No PDF has been processed yet. Upload a PDF first.",
        )

    try:
        answer = rag_ask_question(VECTORSTORE, payload.question)
    except Exception as exc:  # noqa: BLE001
        raise HTTPException(
            status_code=500, detail=f"Failed to generate answer: {exc}"
        ) from exc

    return {"answer": answer}
