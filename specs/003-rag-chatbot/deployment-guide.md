# Deployment Guide for RAG Chatbot

This guide provides instructions for deploying the RAG Chatbot backend API and the Docusaurus frontend to cloud platforms.

## 1. Overview

The RAG Chatbot consists of two main components:
-   **Backend API**: A FastAPI application that handles document ingestion, vector storage (Qdrant), and RAG-based question answering (OpenAI Agents).
-   **Frontend**: A Docusaurus website that hosts the user interface for the chatbot.

We will deploy the Backend API to Render (or a similar PaaS like Railway) and the Docusaurus frontend to a static hosting service (e.g., GitHub Pages or Netlify). Qdrant Cloud will be used as the managed vector database.

## 2. Prerequisites

-   **Backend**:
    -   Python 3.11+
    -   Git
    -   Render Account (or Railway account)
    -   Qdrant Cloud account (Free Tier is sufficient)
    -   OpenAI API Key
-   **Frontend**:
    -   Node.js (LTS version)
    -   npm or Yarn
    -   Git
    -   GitHub Account (for GitHub Pages) or Netlify Account

## 3. Backend Deployment (Example: Render)

Render is a fully managed cloud platform that simplifies deployment of web services.

### 3.1. Prepare your Repository

Ensure your backend code is in a Git repository (e.g., GitHub). Make sure your `requirements.txt` file is up-to-date and your `src/main.py` is the entry point.

### 3.2. Create Render Web Service

1.  **Log in to Render**: Go to [https://dashboard.render.com/](https://dashboard.render.com/) and log in.
2.  **New Web Service**: Click "New" -> "Web Service".
3.  **Connect to Git**: Connect your GitHub repository where your backend code resides.
4.  **Configure Service**:
    -   **Name**: `rag-chatbot-backend` (or similar)
    -   **Region**: Choose a region close to your users and Qdrant instance.
    -   **Branch**: `003-rag-chatbot` (or your main branch)
    -   **Root Directory**: If your backend code is in a subdirectory (e.g., `backend/`), specify that here. Otherwise, leave blank. For this project, it's the root (`.`).
    -   **Runtime**: `Python 3`
    -   **Build Command**: `pip install -r requirements.txt`
    -   **Start Command**: `uvicorn src.main:app --host 0.0.0.0 --port $PORT`
        -   Render automatically sets the `$PORT` environment variable.
    -   **Instance Type**: `Free` (for initial testing)
5.  **Environment Variables**:
    -   Go to the "Environment" section.
    -   Add your secrets:
        -   `OPENAI_API_KEY`: Your OpenAI API key.
        -   `QDRANT_URL`: Your Qdrant Cloud URL.
        -   `QDRANT_API_KEY`: Your Qdrant Cloud API Key.
        -   `QDRANT_COLLECTION_NAME`: `textbook_collection` (or your chosen name).
6.  **Create Web Service**: Click "Create Web Service".

Render will now build and deploy your application. You can monitor the deployment logs. Once deployed, Render will provide you with a public URL for your backend API.

## 4. Frontend Deployment (Example: GitHub Pages for Docusaurus)

Docusaurus sites are static, making them easy to deploy to services like GitHub Pages, Netlify, or Vercel.

### 4.1. Update Docusaurus Config

You need to tell Docusaurus your site's `baseUrl` and where it will be hosted.
Edit `false/my-website/docusaurus.config.ts`:

```typescript
// false/my-website/docusaurus.config.ts
const config: Config = {
  // ... other configs
  baseUrl: '/engineering-humanoid-robotics/', // Your GitHub repo name if deploying to GH Pages
  // ...
};
```
Also, ensure the `navbar.items` is configured correctly, which we have already done.

### 4.2. Build the Docusaurus Site

Navigate to your Docusaurus project directory and build the static assets:

```bash
cd false/my-website
npm install # if not already done
npm run build
```
This will create a `build` directory containing all the static HTML, CSS, and JavaScript files.

### 4.3. Deploy to GitHub Pages

1.  **Configure `package.json`**: Add a `deploy` script to your `false/my-website/package.json` for easy deployment to GitHub Pages.

    ```json
    // false/my-website/package.json
    {
      "scripts": {
        "start": "docusaurus start",
        "build": "docusaurus build",
        "swizzle": "docusaurus swizzle",
        "deploy": "docusaurus deploy" // Add this line
      },
      // ...
    }
    ```

2.  **Run Deploy Command**:
    ```bash
    cd false/my-website
    npm run deploy
    ```
    This command will build your site and push the `build` directory content to the `gh-pages` branch of your GitHub repository. Ensure GitHub Pages is configured to serve from this branch.

## 5. Qdrant Cloud Setup

Qdrant Cloud is a managed vector database. You just need to create an instance and obtain your API key and URL.

1.  **Sign up/Log in**: Go to [https://cloud.qdrant.io/](https://cloud.qdrant.io/).
2.  **Create Cluster**: Follow the instructions to create a new cluster. A free tier is available.
3.  **Get Credentials**: Once the cluster is provisioned, you will receive your `QDRANT_URL` and `QDRANT_API_KEY`. These are the values you'll set as environment variables in your Render backend service.

## 6. Connecting Frontend to Backend

Once both the frontend and backend are deployed:

-   **Update Frontend**: You will need to update the `fetch` call in your Docusaurus `Chatbot` component (`false/my-website/src/components/Chatbot/index.js`) to use the *public URL* of your deployed Render backend service instead of `http://127.0.0.1:8000`.

    ```javascript
    // false/my-website/src/components/Chatbot/index.js
    const response = await fetch('YOUR_RENDER_BACKEND_URL/api/ask', { // <--- UPDATE THIS
      method: 'POST',
      // ...
    });
    ```
-   **Redeploy Frontend**: After updating the URL, rebuild and redeploy your Docusaurus frontend.

This completes the deployment process for your RAG Chatbot.
