import { Router, Request, Response } from 'express';
import multer from 'multer';
import path from 'path';
import Item from '../models/Item';
import { AIService } from '../services/ai.service';

const router = Router();

// Configure Multer for image uploads to the persistent volume
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../../../data/images'));
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

// POST /api/items/upload
router.post('/upload', upload.single('image'), async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No image uploaded' });
    }

    const imagePath = req.file.path;
    const relativePath = path.basename(imagePath);

    // 1. Analyze image via AI Service
    const metadata = await AIService.analyzeImage(imagePath);

    // 2. Generate embedding for semantic search
    const description = `${metadata.color} ${metadata.brand} ${metadata.model}`;
    const embedding = await AIService.getEmbedding(description);

    // 3. Save to MongoDB
    const newItem = new Item({
      brand: metadata.brand,
      itemModel: metadata.model,
      color: metadata.color,
      description: metadata.description || description,
      imagePath: relativePath,
      embedding: embedding
    });

    await newItem.save();

    res.status(201).json(newItem);
  } catch (error: any) {
    console.error('Upload error:', error.message);
    res.status(500).json({ error: 'Failed to process item' });
  }
});

// GET /api/items/search
router.get('/search', async (req: Request, res: Response) => {
  try {
    const { query } = req.query;
    if (!query || typeof query !== 'string') {
      return res.status(400).json({ error: 'Search query is required' });
    }

    const items = await Item.find().lean();
    if (items.length === 0) {
      return res.json([]);
    }

    // 1. Get similarity scores from AI Service
    const embeddings = items.map(item => item.embedding);
    const scores = await AIService.matchItems(query, embeddings);

    // 2. Attach scores and sort
    const scoredItems = items.map((item, index) => ({
      ...item,
      score: scores[index]
    })).sort((a, b) => b.score - a.score);

    res.json(scoredItems);
  } catch (error: any) {
    console.error('Search error:', error.message);
    res.status(500).json({ error: 'Failed to search items' });
  }
});

// GET /api/items (optional, for list all)
router.get('/', async (req, res) => {
    const items = await Item.find().sort({ createdAt: -1 });
    res.json(items);
});

export default router;
