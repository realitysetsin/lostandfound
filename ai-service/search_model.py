from sentence_transformers import SentenceTransformer, util
import torch

class SearchAssistant:
    def __init__(self, model_id="all-MiniLM-L6-v2"):
        self.device = "mps" if torch.backends.mps.is_available() else "cpu"
        print(f"Loading Embedding Model {model_id} on {self.device}...")
        self.model = SentenceTransformer(model_id, device=self.device)
        print("Embedding Model loaded successfully.")

    def get_embedding(self, text: str):
        """Generates a vector embedding for a given string."""
        return self.model.encode(text, convert_to_tensor=True)

    def calculate_similarity(self, query_embedding, item_embeddings):
        """Calculates cosine similarity between a query and a list of items."""
        if item_embeddings.numel() == 0:
            return []
        
        # item_embeddings should be a tensor of all stored item vectors
        cosine_scores = util.cos_sim(query_embedding, item_embeddings)[0]
        return cosine_scores.tolist()

    def format_item_for_embedding(self, item_metadata: dict):
        """Converts structured metadata into a searchable string."""
        # Example: "Brand: Contigo. Model: Snapseal. Color: Purple."
        parts = []
        for key, value in item_metadata.items():
            if value and value != "Unknown":
                parts.append(f"{key}: {value}")
        return ". ".join(parts)
