from langchain_community.document_loaders import PyPDFLoader
from langchain_community.vectorstores import FAISS
from langchain_openai import ChatOpenAI, OpenAIEmbeddings
from langchain_text_splitters import RecursiveCharacterTextSplitter


def build_rag(pdf_path: str):
    # Load PDF
    loader = PyPDFLoader(pdf_path)
    docs = loader.load()

    # Chunking
    splitter = RecursiveCharacterTextSplitter(chunk_size=500, chunk_overlap=50)
    chunks = splitter.split_documents(docs)

    # Embeddings + FAISS
    vectorstore = FAISS.from_documents(chunks, OpenAIEmbeddings())

    return vectorstore


def ask_question(vectorstore, question: str):
    # Retrieve
    docs = vectorstore.similarity_search(question, k=3)

    context = "\n\n".join([d.page_content for d in docs])

    # LLM Answer
    llm = ChatOpenAI()

    prompt = f"""

    {context}

    Question: {question}
    """

    return llm.invoke(prompt).content
