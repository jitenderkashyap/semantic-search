# Semantic Search App

A **semantic search application** built using **Elasticsearch** and **Python**, leveraging **Sentence Transformers (SBERT)** to generate vector embeddings for natural language search. This app allows you to perform **semantic search**—finding relevant documents based on meaning rather than exact keyword matches.

## Features

- Generate vector embeddings from text using **Sentence Transformers (SBERT)**
- Store embeddings in **Elasticsearch vector database**
- Perform **semantic search** using cosine similarity
- Simple Python API for indexing and searching documents
- Supports large-scale document collections

## Tech Stack

- **Python 3.9+**
- **Elasticsearch 9+** with vector search enabled
- **sentence-transformers** (SBERT models)
- **fastapi** (optional, for API endpoint)


var form = new FormData();
form.append("file", fileInput.files[0], "/C:/Users/JITENDER/Downloads/adsf.jpg");

var settings = {
  "url": "http://localhost:8002/embed-image",
  "method": "POST",
  "timeout": 0,
  "processData": false,
  "mimeType": "multipart/form-data",
  "contentType": false,
  "data": form
};

$.ajax(settings).done(function (response) {
  console.log(response);
});
