# RoamAI: Python FastAPI AI Backend Masterclass

This document provides a comprehensive, step-by-step breakdown of how the **Python AI Backend** was designed and implemented for **RoamAI**.

---

## 1. Why Python for AI & Backend Architecture?

Python is the global standard for Artificial Intelligence and Machine Learning due to its rich ecosystem:
- **FastAPI**: The fastest modern Python web framework, built on `Starlette` (for async performance) and `Pydantic` (for data validation).
- **Pydantic**: Enforces strict compile-time and runtime type safety on incoming HTTP payloads and response models.
- **RAG & Vector Stores**: Enables vector mathematics, embeddings, and similarity search.

---

## 2. Backend Project Structure

```text
d:\AI projects\roam-ai\backend\
├── requirements.txt         # Dependencies (FastAPI, Uvicorn, Pydantic, Numpy)
├── models.py                # Pydantic Request & Response Schemas
├── hotels_db.py             # Hotel Property Database & 64-D Vector Embeddings
├── rag_engine.py            # Python RAG Vector Cosine Similarity Engine
├── tools.py                 # LangChain-style Executable Tool Handlers
├── agent_engine.py          # Python ReAct Agent Loop (Thought -> Action -> Observation)
├── main.py                  # FastAPI Entrypoint & REST API Endpoints
└── BACKEND_EXPLANATION.md   # This educational architecture guide
```

---

## 3. Core Modules Explained

### A. Data Modeling (`models.py`)
FastAPI uses Pydantic to ensure all incoming JSON payloads match strict schemas:
```python
class ChatRequest(BaseModel):
    message: str

class ChatResponse(BaseModel):
    id: str
    sender: str = "agent"
    text: str
    thoughtSteps: List[AgentStepModel]
    retrievedRAGChunks: List[RAGChunkModel]
```

### B. Python RAG Vector Engine (`rag_engine.py`)
Computes mathematical Cosine Similarity between 64-dimensional vectors:
$$\text{Cosine Similarity}(A, B) = \frac{\sum (A_i \times B_i)}{\sqrt{\sum A_i^2} \times \sqrt{\sum B_i^2}}$$

1. **`chunk_hotels`**: Deconstructs hotels into semantic units (Overview, Facilities, Rooms, Reviews).
2. **`retrieve_rag_context`**: Matches the user query against all chunks in vector space and returns the Top-4 candidates.

### C. ReAct Agent Loop (`agent_engine.py`)
1. **`Thought`**: Reasons about the user's intent (e.g. searching hotels vs calculating total price).
2. **`Action Tool`**: Executes the appropriate function (`search_hotels_tool`, `compare_hotels_tool`, `calculate_cost_tool`).
3. **`Observation`**: Reviews the tool execution output.
4. **`Final Response`**: Formats grounded text and returns structured hotel cards to the frontend.

---

## 4. How to Run the Python Backend

From `d:\AI projects\roam-ai\backend`:

1. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

2. **Start the FastAPI Server**:
   ```bash
   uvicorn main:app --reload --port 8000
   ```

3. **Interactive API Documentation (Swagger UI)**:
   Open your browser at **`http://localhost:8000/docs`** to test all endpoints interactively!
