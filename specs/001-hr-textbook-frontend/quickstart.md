# Quickstart: Engineering Humanoid Robotics Textbook (Frontend Only)

This guide provides instructions to set up and run the "Engineering Humanoid Robotics Textbook" Docusaurus site locally for development and content preview.

## Prerequisites

*   Node.js (LTS version recommended)
*   npm or Yarn (Yarn is typically used with Docusaurus)
*   Git

## Setup

1.  **Clone the repository:**
    ```bash
    git clone <repository_url>
    cd <repository_name>
    ```
2.  **Checkout the feature branch:**
    ```bash
    git checkout 001-hr-textbook-frontend
    ```
3.  **Install dependencies:**
    Navigate to the Docusaurus project root (e.g., `my-website/` or repository root if Docusaurus is at top-level) and install its dependencies.
    ```bash
    cd <docusaurus_project_root> # e.g., cd my-website
    npm install # or yarn install
    ```

## Running Locally

1.  **Start the development server:**
    ```bash
    npm start # or yarn start
    ```
    This command starts a local development server and opens a browser window. Most changes are reflected live without restarting the server.

2.  **Access the site:**
    The site should be accessible at `http://localhost:3000` (or another port if 3000 is occupied).

## Building for Production

1.  **Generate static content:**
    ```bash
    npm run build # or yarn build
    ```
    This command generates static content into the `build` directory and can be served by any static content hosting service.

## Deployment (GitHub Pages)

This project is configured for deployment to GitHub Pages. Ensure the `docusaurus.config.js` and `package.json` are correctly set up for your GitHub repository.

To deploy:
```bash
GIT_USER=<YOUR_GITHUB_USERNAME> USE_SSH=true npm run deploy # or yarn deploy
```
*Replace `<YOUR_GITHUB_USERNAME>` with your actual GitHub username.*
