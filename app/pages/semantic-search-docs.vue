<template>
  <div class="max-w-5xl mx-auto px-4 py-10 space-y-8">

    <!-- Title -->
    <section>
      <h1 class="text-3xl font-bold mb-2">
        🚀 Semantic Search with Python & Elasticsearch
      </h1>
      <p class="text-gray-500">
        Build a semantic search embedding API using Python, FastAPI, and
        <span class="font-medium">all-mpnet-base-v2</span>.
      </p>
    </section>

    <!-- Model Info -->
    <section class="space-y-2">
      <h2 class="text-xl font-semibold">🧠 Model Used</h2>
      <ul class="list-disc list-inside text-gray-600">
        <li><strong>Model:</strong> all-mpnet-base-v2</li>
        <li><strong>Library:</strong> sentence-transformers</li>
        <li><strong>Purpose:</strong> Generate embeddings for semantic search</li>
      </ul>
    </section>

    <!-- Step 1 -->
    <section class="space-y-2">
      <h2 class="text-xl font-semibold">📦 Step 1: Install Dependencies</h2>
      <pre class="bg-gray-900 text-gray-100 rounded-lg p-4 overflow-x-auto">
<code>pip install fastapi uvicorn sentence-transformers pillow</code>
      </pre>
    </section>

    <!-- Step 2 -->
    <section class="space-y-2">
      <h2 class="text-xl font-semibold">📁 Step 2: Create File</h2>
      <pre class="bg-gray-900 text-gray-100 rounded-lg p-4">
<code>sentence_api.py</code>
      </pre>
    </section>

    <!-- Step 3 -->
    <section class="space-y-4">
      <h2 class="text-xl font-semibold">🧩 Step 3: Add API Code</h2>
      <pre class="bg-gray-900 text-gray-100 rounded-lg p-4 overflow-x-auto text-sm">
<code>from fastapi import FastAPI
from pydantic import BaseModel
from sentence_transformers import SentenceTransformer
import uvicorn
from typing import List

# pip install fastapi uvicorn sentence-transformers pillow

# Load the sentence transformer model
model = SentenceTransformer('all-mpnet-base-v2')

# Create FastAPI app
app = FastAPI()

# Request body model
class SentenceRequest(BaseModel):
    sentences: List[str]

# API endpoint
@app.post("/embed")
def get_embedding(request: SentenceRequest):
    embeddings = model.encode(request.sentences)
    return {
        "sentences": request.sentences,
        "embeddings": [emb.tolist() for emb in embeddings]
    }

if __name__ == "__main__":
    uvicorn.run("sentence_api:app", host="127.0.0.1", port=8000, reload=True)</code>
      </pre>
    </section>

    <!-- Step 4 -->
    <section class="space-y-2">
      <h2 class="text-xl font-semibold">▶️ Step 4: Run the Server</h2>
      <pre class="bg-gray-900 text-gray-100 rounded-lg p-4">
<code>python sentence_api.py</code>
      </pre>
      <p class="text-gray-600">
        Server will run at:
        <span class="font-mono">http://127.0.0.1:8000</span>
      </p>
    </section>

    <!-- API Endpoint -->
    <section class="space-y-4">
      <h2 class="text-xl font-semibold">🔌 API Endpoint</h2>

      <div>
        <p class="font-medium mb-1">POST /embed – Request</p>
        <pre class="bg-gray-900 text-gray-100 rounded-lg p-4 overflow-x-auto">
<code>{
  "sentences": [
    "Semantic search is powerful",
    "Nuxt.js is a great frontend framework"
  ]
}</code>
        </pre>
      </div>

      <div>
        <p class="font-medium mb-1">Response</p>
        <pre class="bg-gray-900 text-gray-100 rounded-lg p-4 overflow-x-auto">
<code>{
  "sentences": [...],
  "embeddings": [
    [0.0123, 0.9876, ...],
    [0.4567, 0.1234, ...]
  ]
}</code>
        </pre>
      </div>
    </section>

    <!-- Next Steps -->
    <section class="space-y-2">
      <h2 class="text-xl font-semibold">✅ Next Steps</h2>
      <ul class="list-disc list-inside text-gray-600">
        <li>Store embeddings in Elasticsearch</li>
        <li>Use cosine similarity for semantic search</li>
        <li>Call this API from Nuxt 3 using <code>$fetch</code></li>
      </ul>
    </section>

  </div>
</template>
