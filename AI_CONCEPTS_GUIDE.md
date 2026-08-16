# RoamAI: Comprehensive AI Concepts & Architecture Guide

Welcome to the **RoamAI Educational Masterclass**! This document explains every foundational concept implemented in this project: **Large Language Models (LLMs)**, **Retrieval-Augmented Generation (RAG)**, **Vector Embeddings**, and **LangChain-style ReAct Agents**.

---

## 1. Large Language Models (LLMs) & Function Calling

### What is an LLM?
A Large Language Model (e.g., Gemini, GPT-4) is a deep neural network trained on vast amounts of text. It predicts the next most probable token (word/subword) given a prompt context.

### What is Function Calling / Tool Calling?
By default, LLMs only produce plain text. However, applications need LLMs to interact with databases, compute calculations, or query APIs.
- Instead of returning human text, the LLM outputs a **structured JSON payload** representing a function call.
- Example LLM Output:
  ```json
  {
    "tool_name": "search_hotels",
    "arguments": {
      "destination": "Bali",
      "max_price": 300,
      "facilities": "Swimming Pool, Spa"
    }
  }
  ```
- In RoamAI, see [`src/ai/tools.ts`](file:///d:/AI%20projects/roam-ai/src/ai/tools.ts) for our executable tool registry!

---

## 2. Retrieval-Augmented Generation (RAG)

### Why is RAG Necessary?
1. **Factuality & Grounding**: Standard LLMs can invent ("hallucinate") details, rates, or amenities that do not exist.
2. **Private Data Access**: Real-world hotel databases change constantly. We cannot re-train an LLM every time a hotel changes price.

### The 4 Steps of RAG in RoamAI:
1. **Chunking**: Document text (hotel summaries, facilities, room pricing, reviews) is broken into small, distinct text chunks (`src/ai/ragEngine.ts` -> `chunkHotels`).
2. **Embedding Generation**: Text chunks and user queries are converted into high-dimensional numerical vectors (`embedQueryText`).
3. **Similarity Search**: When a user asks a question, we compute the **Cosine Similarity** between the query vector and all chunk vectors:
   $$\text{Cosine Similarity}(A, B) = \frac{A \cdot B}{\|A\| \|B\|}$$
4. **Context Injection**: The top $K$ most relevant chunks are inserted directly into the system prompt:
   ```text
   ==================================================
   RETRIEVED KNOWLEDGE BASE CONTEXT (RAG):
   [Chunk #1] Ayu Maya Sanctuary in Bali ($280/night, 9.6 review score)
   [Chunk #2] Facilities: Swimming Pool, Spa & Wellness, Ocean View...
   ==================================================
   ```

---

## 3. ReAct Agent Loop (LangChain Pattern)

### What is ReAct?
ReAct stands for **Reasoning + Acting**. It enables an AI agent to break complex user goals into an iterative loop:

1. **Thought**: The agent reasons about what data is needed to answer the user query.
2. **Action**: The agent executes a tool (e.g., `search_hotels`, `compare_hotels`, `calculate_cost`, or `generate_itinerary`).
3. **Observation**: The agent inspects the output from the tool execution.
4. **Final Response**: The agent synthesizes the answer and updates the reactive web UI!

Check out the interactive **ReAct Thought Chain timeline** inside the chat UI (`src/components/ChatAgent.tsx`) to watch this reasoning step-by-step!

---

## 4. How to Explore the Code

- **RAG Math & Chunking**: Read [`src/ai/ragEngine.ts`](file:///d:/AI%20projects/roam-ai/src/ai/ragEngine.ts).
- **Tools & Execution**: Read [`src/ai/tools.ts`](file:///d:/AI%20projects/roam-ai/src/ai/tools.ts).
- **ReAct Agent Loop**: Read [`src/ai/agentEngine.ts`](file:///d:/AI%20projects/roam-ai/src/ai/agentEngine.ts).
- **System Prompts**: Read [`src/ai/systemPrompts.ts`](file:///d:/AI%20projects/roam-ai/src/ai/systemPrompts.ts).
- **RAG Visual Debugger**: Click the **RAG Inspector** tab in the top navigation bar to test query vector embeddings live!
