from fastapi import FastAPI, UploadFile, File
from sentence_transformers import SentenceTransformer
from PIL import Image
import io
import uvicorn

# Load CLIP image-text model
model = SentenceTransformer("clip-ViT-B-32")

app = FastAPI(title="Image Embedding API")

@app.get("/health")
def health_check():
    return {
        "status": "ok",
        "service": "image-embedding-api"
    }

@app.post("/embed-image")
async def embed_image(file: UploadFile = File(...)):
    # Read image bytes
    image_bytes = await file.read()

    # Same as: Image.open(img_path).convert("RGB")
    image = Image.open(io.BytesIO(image_bytes)).convert("RGB")

    # Generate embedding
    embedding = model.encode(image)

    return {
        "embedding": embedding.tolist(),
        "dimension": len(embedding)
    }

if __name__ == "__main__":
    uvicorn.run(
        "image_embedding_api:app",
        host="0.0.0.0",
        port=8002,   
        reload=True
    )
