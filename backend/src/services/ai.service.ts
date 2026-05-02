import axios from 'axios';
import FormData from 'form-data';
import fs from 'fs';

const AI_SERVICE_URL = process.env.AI_SERVICE_URL || 'http://localhost:8000';

export class AIService {
  static async analyzeImage(imagePath: string) {
    const formData = new FormData();
    formData.append('file', fs.createReadStream(imagePath));

    const response = await axios.post(`${AI_SERVICE_URL}/analyze`, formData, {
      headers: formData.getHeaders(),
    });

    return response.data;
  }

  static async getEmbedding(text: string) {
    const response = await axios.post(`${AI_SERVICE_URL}/embed`, { text });
    return response.data.embedding;
  }

  static async matchItems(query: string, itemEmbeddings: number[][]) {
    const response = await axios.post(`${AI_SERVICE_URL}/match`, {
      query,
      item_embeddings: itemEmbeddings,
    });
    return response.data.scores;
  }
}
