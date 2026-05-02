import torch
from transformers import AutoProcessor, AutoModelForCausalLM
from PIL import Image
import io

class VisionAssistant:
    def __init__(self, model_id="microsoft/Florence-2-base"):
        self.device = "mps" if torch.backends.mps.is_available() else "cpu"
        self.torch_dtype = torch.float32 # base model works well with float32 on CPU/MPS
        
        print(f"Loading {model_id} on {self.device}...")
        self.model = AutoModelForCausalLM.from_pretrained(
            model_id, 
            trust_remote_code=True, 
            torch_dtype=self.torch_dtype,
            attn_implementation="eager"
        ).to(self.device)
        self.processor = AutoProcessor.from_pretrained(model_id, trust_remote_code=True)
        print("Model loaded successfully.")

    def run_task(self, image: Image.Image, task_prompt: str, text_input: str = ""):
        prompt = task_prompt + text_input
        inputs = self.processor(text=prompt, images=image, return_tensors="pt").to(self.device, self.torch_dtype)

        print(f"Task prompt: {task_prompt}")
        generated_ids = self.model.generate(
            input_ids=inputs["input_ids"],
            pixel_values=inputs["pixel_values"],
            max_new_tokens=1024,
            num_beams=3,
            do_sample=False,
            use_cache=False
        )
        
        generated_text = self.processor.batch_decode(generated_ids, skip_special_tokens=False)[0]
        parsed_answer = self.processor.post_process_generation(
            generated_text, 
            task=task_prompt, 
            image_size=(image.width, image.height)
        )
        return parsed_answer

    def analyze_item(self, image_bytes: bytes):
        image = Image.open(io.BytesIO(image_bytes)).convert("RGB")
        
        # 1. Get detailed description for color and model
        caption = self.run_task(image, "<MORE_DETAILED_CAPTION>")
        caption_text = caption["<MORE_DETAILED_CAPTION>"]
        
        # 2. Try to find brand names via OCR
        ocr = self.run_task(image, "<OCR>")
        ocr_text = ocr["<OCR>"]
        
        # 3. Simple heuristic parsing (we'll improve this with an LLM in the next task)
        # For now, we return the raw strings to prove it works
        return {
            "brand": ocr_text.strip() or "Unknown",
            "model": caption_text.split(',')[0].strip() if caption_text else "Unknown",
            "color": "Extracted from: " + caption_text[:50],
            "size": "Analysis pending"
        }
