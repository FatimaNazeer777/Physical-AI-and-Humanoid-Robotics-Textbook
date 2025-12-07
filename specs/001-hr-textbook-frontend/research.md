# Research: Engineering Humanoid Robotics Textbook (Frontend Only)

## Technology Choices Confirmed

### Docusaurus v3
- **Decision**: Docusaurus v3 is chosen as the static site generator.
- **Rationale**: It is a React-based open-source framework specifically designed for building documentation websites, offering excellent support for Markdown/MDX, theming, and plugins. It natively supports sidebar navigation, versioning (for future textbook editions), and responsive design. Its use aligns with the "Favor open-source, scalable tools; avoid vendor lock-in" principle from the Constitution.
- **Alternatives considered**: Next.js (more general-purpose web framework, higher setup overhead for purely docs), Jekyll/Hugo (not React-based, less flexible for interactive components).

### Markdown/MDX for Content
- **Decision**: Content will be authored in Markdown and MDX.
- **Rationale**: Markdown provides a simple, readable format for text content. MDX extends Markdown with JSX, allowing for embedding React components directly within content, which is crucial for interactive elements like quizzes and custom admonitions. This aligns with the "Educational Integrity" principle by enabling rich, interactive learning experiences.
- **Alternatives considered**: Pure HTML (too verbose for authors), custom CMS (overkill for static site).

### Mermaid.js for Diagrams
- **Decision**: Mermaid.js will be used for embedding diagrams.
- **Rationale**: Mermaid allows defining diagrams and flowcharts using simple text-based syntax, which is version-controllable and easy to update. Docusaurus has good integration options for Mermaid, enabling the "Interactive Elements" requirement without complex image generation workflows. This supports "Educational Integrity" by providing clear visual explanations.
- **Alternatives considered**: Static image files (harder to update, not version-controllable in text form), SVG directly (more complex authoring).

### Custom CSS Theme
- **Decision**: A custom Slack-like CSS theme will be applied.
- **Rationale**: Provides a distinct and aesthetically pleasing visual identity for the textbook, aligning with the "User Experience Excellence" principle. The theme supports light/dark mode, enhancing accessibility and user preference.
- **Alternatives considered**: Default Docusaurus theme (lacks brand identity), other off-the-shelf themes (may not match desired aesthetic or principles).
