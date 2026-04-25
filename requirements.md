# Product Requirements Document: School Lost & Found Assistant (Prototype)

## 1. Project Objective
To create a local-first, AI-driven application that simplifies the process of identifying and retrieving lost items at a school. The system utilizes computer vision to catalog items and semantic search to help users find them via a "Google-esque" minimalist web interface.

## 2. User Flow
1.  **Staff Input:** A staff member uploads an existing photo of a "found" item from their computer to the application.
2.  **AI Processing:** A local computer vision model analyzes the image to identify key attributes (brand, model, color, size).
3.  **Storage:** Item metadata is saved to a local NoSQL database, and the image is persisted to the local file system.
4.  **User Search:** A student or parent visits the "Lost" page and enters a natural language query (e.g., "blue metal bottle").
5.  **Retrieval:** The system uses a local LLM to perform semantic matching and returns a gallery of relevant "found" items with photos and descriptions.

## 3. Functional Requirements
* **Image Upload:** Simple drag-and-drop or file-picker interface for desktop use.
* **Automated Classification:** Use a local vision model to extract:
    * **Brand** (e.g., Contigo, Hydro Flask)
    * **Model/Type** (e.g., Snapseal, Backpack)
    * **Color** (e.g., Purple, Matte Black)
    * **Size/Scale** (e.g., 24 oz, Large)
* **Image Persistence:**
    * Uploaded images must be stored permanently on the host machine.
    * Images must be retrievable for display in search results.
* **Semantic Search:** * Flexible matching powered by a local LLM (e.g., "liquid container" matches "water bottle").
    * Natural language query support.
* **Search Results Gallery:**
    * Display matches in order of relevance.
    * Each result must show the original photo, metadata tags, and a relevance score.

## 4. Technical Constraints & Architecture
* **Deployment:** Entirely local execution; no external cloud dependencies for core logic.
* **Hybrid Stack:**
    * **Frontend/Backend:** Node.js with TypeScript.
    * **AI Agent:** A containerized Python service for model inference (Vision and LLM).
    * **Database:** NoSQL (e.g., MongoDB) running in a container.
* **Image Storage Strategy:** **Docker Volume Mapping**
    * Images are saved to a host-mapped directory (e.g., `./data/images`).
    * The database stores relative file paths for frontend resolution.
* **Local Models:**
    * **Vision Model:** Open-weight model for image analysis (e.g., running in the Python container).
    * **LLM Assistant:** Local LLM (e.g., Llama 3 or Mistral via Ollama) for search interpretation and matching.

## 5. UI/UX Design
* **Aesthetic:** "Google-esque" minimalism—clean white spaces, colorful accents, and rounded buttons.
* **Navigation:**
    * **Home Page:** Overview of the project.
    * **Add Item:** Interface for staff uploads.
    * **Lost Page:** Search interface and results gallery.

## 6. Out of Scope
* User accounts or authentication.
* Mobile-specific optimization or native camera integration.
* Automated alerts, notifications, or "Digital Locker" features.
* Automated blurring of personal information.