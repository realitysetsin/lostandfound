from fastapi import FastAPI, UploadFile, File
from pydantic import BaseModel
from typing import List, Optional
from vision_model import VisionAssistant

app = FastAPI(title="Lost & Found AI Service")

# Initialize vision model on startup
vision = VisionAssistant()

class SearchQuery(BaseModel):
    query: str

class ItemMetadata(BaseModel):
    brand: Optional[str] = None
    model: Optional[str] = None
    color: Optional[str] = None
    size: Optional[str] = None

@app.get("/health")
async def health_check():
    return {"status": "ok", "service": "ai-service"}

@app.post("/analyze", response_model=ItemMetadata)
async def analyze_image(file: UploadFile = File(...)):
    image_bytes = await file.read()
    metadata = vision.analyze_item(image_bytes)
    return ItemMetadata(**metadata)

@app.post("/match")
async def match_items(search: SearchQuery):
    # TODO: Integrate LLM/Embedding model in next step
    return {"query": search.query, "matches": []}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
