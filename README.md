# DocuMind AI

**AI-Powered Document Intelligence Web Application**

DocuMind AI is a full-stack AI-powered document intelligence application that allows users to upload, extract, summarize, and ask questions about PDF and TXT documents using locally hosted Large Language Models (LLMs).

The application implements Retrieval-Augmented Generation (RAG) to retrieve relevant document content and generate context-aware answers based on the uploaded documents.

## Features

- **Document Upload** – Upload PDF and TXT files.
- **Text Extraction** – Extract text content from uploaded documents.
- **AI Summarization** – Generate concise document summaries using a locally hosted AI model.
- **Document Question Answering** – Ask questions about uploaded documents using RAG.
- **TF-IDF Retrieval** – Retrieve relevant text chunks using TF-IDF and cosine similarity.
- **Document Management** – View and delete uploaded documents.
- **Local AI Processing** – Run AI inference locally using Ollama without relying on paid external AI APIs.

## Technology Stack

| Category        | Technologies                                |
| --------------- | ------------------------------------------- |
| Frontend        | Next.js, React.js, JavaScript, Tailwind CSS |
| Backend         | Python, FastAPI                             |
| AI Model        | Ollama, Qwen3 1.7B                          |
| Database        | SQLite                                      |
| PDF Processing  | PyMuPDF                                     |
| Text Retrieval  | Scikit-learn, TF-IDF, Cosine Similarity     |
| Version Control | Git, GitHub                                 |

## System Architecture

```text
User
 |
 v
Next.js Frontend
 |
 v
FastAPI Backend
 |
 +---- SQLite Database
 |
 +---- Document Processing
 |       |
 |       +---- PDF/TXT Extraction
 |       +---- Text Chunking
 |
 +---- AI Services
         |
         +---- TF-IDF Retrieval
         +---- Cosine Similarity
         +---- Ollama (Qwen3 1.7B)
```

## Project Structure

```text
DocuMind-AI/
|
+-- backend/
|   +-- app/
|   |   +-- api/
|   |   |   +-- routes/
|   |   +-- core/
|   |   +-- database/
|   |   +-- schemas/
|   |   +-- services/
|   |   +-- main.py
|   +-- uploads/
|   +-- requirements.txt
|
+-- frontend/
|   +-- src/
|   |   +-- app/
|   |   |   +-- components/
|   |   |   +-- hooks/
|   |   |   +-- dashboard.module.css
|   |   |   +-- globals.css
|   |   |   +-- layout.js
|   |   |   +-- page.js
|   |   +-- services/
|   |       +-- api.js
|   +-- package.json
|
+-- README.md
```

## Getting Started

### Prerequisites

Make sure you have installed:

- Python 3.10+
- Node.js and npm
- Ollama
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Chrisjohanes/DocuMind-AI.git

cd DocuMind-AI
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create a Python virtual environment:

```bash
python -m venv venv
```

Activate the virtual environment on Windows PowerShell:

```powershell
.\venv\Scripts\Activate.ps1
```

Install the required dependencies:

```bash
pip install -r requirements.txt
```

Start the FastAPI development server:

```bash
fastapi dev app/main.py
```

Backend API:

`http://localhost:8000`

API Documentation (Swagger UI):

`http://localhost:8000/docs`

### 3. Ollama Setup

Download and install Ollama from:

https://ollama.com/

Pull the required language model:

```bash
ollama pull qwen3:1.7b
```

Make sure the Ollama service is running locally before using the AI features.

### 4. Frontend Setup

Open a new terminal and navigate to the frontend directory:

```bash
cd DocuMind-AI/frontend
```

Install the frontend dependencies:

```bash
npm install
```

Create a `.env.local` file inside the frontend directory:

```env
NEXT_PUBLIC_API_BASE_URL=http://127.0.0.1:8000
```

Start the Next.js development server:

```bash
npm run dev
```

Open the application in your browser:

`http://localhost:3000`

### 5. Run the Application

To use the application, make sure these services are running:

- **Frontend:** Next.js development server (`localhost:3000`)
- **Backend:** FastAPI server (`localhost:8000`)
- **AI Model:** Ollama local service (`localhost:11434`)

## How It Works

1. Users upload a PDF or TXT document through the frontend.
2. The backend extracts text content from the uploaded document.
3. Users can generate an AI-powered summary of the document.
4. For question answering, the extracted document text is divided into smaller chunks.
5. TF-IDF and cosine similarity identify relevant chunks based on the user's question.
6. The retrieved context is sent to the locally hosted Ollama model.
7. The AI generates an answer using the retrieved document content.

## Current Limitations

- AI processing speed depends on local hardware capabilities.
- Text retrieval currently uses TF-IDF rather than semantic embeddings.
- Only PDF and TXT document formats are supported.
- Document chunks and retrieval indexes are cached temporarily in backend memory.

## Future Improvements

- Implement semantic search using vector embeddings.
- Add persistent document indexing.
- Support additional document formats.
- Implement streaming AI responses.
- Improve document processing and retrieval performance.

## Author

**Christian Johanes**

Bina Nusantara University

- GitHub: https://github.com/Chrisjohanes
- Portfolio: https://chrisjohanes.github.io/joh-stack/
