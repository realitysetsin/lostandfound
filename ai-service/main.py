from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional, Dict
import torch
from vision_model import VisionAssistant
from search_model import SearchAssistant

app = FastAPI(title="Lost & Found AI Service")

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:3000",
    ], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize models on startup
vision = VisionAssistant()
search = SearchAssistant()

class SearchQuery(BaseModel):
    query: str
    item_embeddings: Optional[List[List[float]]] = None # List of vectors to compare against

class EmbeddingRequest(BaseModel):
    text: str

class ItemMetadata(BaseModel):
    brand: Optional[str] = None
    model: Optional[str] = None
    color: Optional[str] = None
    size: Optional[str] = None
    description: Optional[str] = None

@app.get("/health")
async def health_check():
    return {"status": "ok", "service": "ai-service"}

@app.post("/analyze", response_model=ItemMetadata)
async def analyze_image(file: UploadFile = File(...)):
    image_bytes = await file.read()
    metadata = vision.analyze_item(image_bytes)
    return ItemMetadata(**metadata)

@app.post("/embed")
async def embed_text(request: EmbeddingRequest):
    embedding = search.get_embedding(request.text)
    return {"embedding": embedding.tolist()}

@app.post("/match")
async def match_items(request: SearchQuery):
    query_embedding = search.get_embedding(request.query)
    
    if not request.item_embeddings:
        return {"query_embedding": query_embedding.tolist(), "matches": []}
    
    # Convert list of lists back to tensor for similarity calculation
    item_embeddings_tensor = torch.tensor(request.item_embeddings).to(search.device)
    scores = search.calculate_similarity(query_embedding, item_embeddings_tensor)
    
    return {
        "query_embedding": query_embedding.tolist(),
        "scores": scores
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
