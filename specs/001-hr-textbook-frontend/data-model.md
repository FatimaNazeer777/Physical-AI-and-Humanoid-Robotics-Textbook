# Data Model: Engineering Humanoid Robotics Textbook (Frontend Only)

## Overview
Given that this is a static, frontend-only Docusaurus site, the "data model" primarily refers to the structure and format of the content itself, rather than a traditional database schema. Content is managed through Markdown and MDX files, with some structured data for quizzes.

## Key Content Entities

### 1. Chapter
- **Description**: Represents a single chapter of the textbook.
- **Format**: Markdown (`.md`) or MDX (`.mdx`) files.
- **Attributes**:
    - `id`: (Implicit from filename/path, e.g., `chapter1`)
    - `title`: (Defined in frontmatter, e.g., `title: Introduction to Physical AI`)
    - `slug`: (Optional, for URL customization)
    - `sidebar_position`: (For ordering in sidebar)
    - `tags`: (Optional, for categorization)
    - `content`: Markdown/MDX text, including:
        - Headings (`#`, `##`, etc.)
        - Paragraphs
        - Bullet points / lists
        - Code blocks (syntax-highlighted, e.g., ````python`, ````ros`)
        - Admonitions (`:::tip`, `:::warning`)
        - Embedded Mermaid diagrams (`<Mermaid />` React component in MDX)
        - Embedded Quizzes (`<Quiz />` React component in MDX)
- **Relationships**: Ordered sequence within the `docs` directory, linked via Docusaurus sidebar configuration.

### 2. Quiz (Embedded)
- **Description**: A multiple-choice quiz embedded within a chapter.
- **Format**: JSON structure passed as props to a React component (`<Quiz />`) within an MDX file.
- **Attributes**:
    - `question`: String (The quiz question)
    - `options`: Array of strings (Possible answers)
    - `correctAnswerIndex`: Integer (0-based index of the correct option)
    - `explanation`: String (Optional, explanation for the answer)
- **Validation Rules**:
    - Each quiz must have a question.
    - Each quiz must have at least two options.
    - `correctAnswerIndex` must be a valid index within the `options` array.

### 3. Image/Diagram (Mermaid)
- **Description**: Visual representations within chapters.
- **Format**: Text-based Mermaid syntax embedded within MDX files, rendered by a React component.
- **Attributes**:
    - `code`: String (Mermaid diagram definition)
    - `altText`: String (For accessibility, required for WCAG 2.1 compliance)
- **Validation Rules**:
    - `altText` must be provided for all Mermaid diagrams.

### 4. Custom CSS Variables (Theme)
- **Description**: Global styling properties for the Docusaurus theme.
- **Format**: CSS variables defined in `src/css/custom.css`.
- **Attributes**:
    - `--background`, `--foreground`, `--primary`, `--secondary`, etc. (color palette)
    - `--font-sans`, `--font-serif`, `--font-mono` (font stacks)
    - `--radius` (border radius)
    - `--shadow-*` (shadow definitions)
- **Relationships**: Consumed by Docusaurus's styling system and directly by components.

## Data Flow (Content Creation to Display)

1.  **Authoring**: Content creators write `.md` / `.mdx` files for chapters, embedding Mermaid syntax and JSON for quizzes directly within the MDX.
2.  **Docusaurus Build**: The Docusaurus build process (triggered for GitHub Pages deployment) processes these Markdown/MDX files.
3.  **React Rendering**: MDX files are converted into React components. Embedded Mermaid and Quiz components are hydrated with their respective data (text definitions, JSON).
4.  **Static HTML Generation**: Docusaurus generates static HTML, CSS, and JavaScript files for the entire website.
5.  **Deployment**: These static assets are deployed to GitHub Pages.
6.  **User Access**: Users access the static website, and content is rendered in their browser.
