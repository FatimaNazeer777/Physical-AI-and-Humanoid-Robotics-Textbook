---
id: 1
title: Scaffold hr-textbook-frontend feature spec
stage: spec
date: 2025-12-02
surface: agent
model: gemini-1.5-flash-latest
feature: 001-hr-textbook-frontend
branch: 001-hr-textbook-frontend
user: AHSEN
command: /sp.specify # Specification: Engineering Humanoid Robotics Textbook (Frontend Only) ... (truncated)
labels: ["spec", "scaffolding"]
links:
  spec: specs/001-hr-textbook-frontend/spec.md
  ticket: null
  adr: null
  pr: null
files:
- specs/001-hr-textbook-frontend/spec.md
- specs/001-hr-textbook-frontend/checklists/requirements.md
tests:

---

## Prompt

# Specification: Engineering Humanoid Robotics Textbook (Frontend Only) ## Overview Create a Docusaurus-based static site for an interactive textbook titled "Engineering Humanoid Robotics". This is Phase 1: Core book structure and content generation. Focus on educational delivery of Panaversity's Physical AI & Humanoid Robotics course. Deploy to GitHub Pages. Future phases will add RAG chatbot, auth, Urdu translation, and personalization. ## Why? To provide accessible, syllabus-aligned learning for students/engineers on humanoid robotics – from simulation to real-world deployment. Ensures structured, engaging content that scales to AI enhancements. ## What (High-Level Requirements) - **Site Structure**: Classic Docusaurus preset with docs sidebar (10 chapters), navbar (Home, Syllabus, About), footer (Panaversity links, CC-BY license). - **Chapters (Exactly 10, Markdown/MDX)**: Based on syllabus – generate content with headings, bullet points, code blocks (Python/ROS placeholders), Mermaid diagrams (e.g., ROS node flows), and JSON quizzes (5 MCQs each). 1. Introduction to Physical AI & Embodied Intelligence 2. ROS 2: The Robotic Nervous System 3. Gazebo & Unity: Digital Twins 4. NVIDIA Isaac Platform 5. Humanoid Kinematics & Bipedal Locomotion 6. Perception: Vision, LiDAR, IMUs 7. Manipulation & Grasping 8. Vision-Language-Action (VLA) 9. Conversational Robotics 10. Capstone: Autonomous Humanoid - **Content Guidelines**: 800-1500 words/chapter; include learning outcomes, key terms, examples (e.g., URDF for humanoids), and references (ROS docs, NVIDIA guides). Use admonitions for tips/warnings. - **Interactive Elements (Basic)**: Embed Mermaid for diagrams (e.g., bipedal ZMP balance), code blocks with syntax highlighting, collapsible quizzes (JSON via MDX). - **Theme & Styling**: Apply custom Slack-like CSS (provided below) for purple/muted tones, Lato font. Support light/dark mode toggle. Ensure responsive (mobile-first for students). - **Homepage**: Hero section with book title, syllabus overview, "Start Reading" CTA. - **Deployment**: GitHub Pages ready; include build script. ## Edge Cases & Constraints - No backend yet (static only); placeholders for buttons (e.g., "Personalize" – comment with future hook). - Accessibility: Alt text on diagrams, ARIA labels on quizzes. - Performance: Optimize for <3s load; lazy-load embeds. - Exclusions: No RAG/auth/Urdu yet – add hooks (e.g., <div id="personalize-hook">). ## Custom CSS Theme (Slack-Like – Paste in src/css/custom.css) :root { --background: rgb(255 255 255); --foreground: rgb(29 29 29); --card: rgb(248 248 248); --card-foreground: rgb(29 29 29); --popover: rgb(248 248 248); --popover-foreground: rgb(29 29 29); --primary: rgb(97 28 105); --primary-foreground: rgb(255 255 255); --secondary: rgb(244 240 247); --secondary-foreground: rgb(75 21 76); --muted: rgb(245 245 245); --muted-foreground: rgb(96 96 96); --accent: rgb(222 211 223); --accent-foreground: rgb(75 21 76); --destructive: rgb(224 33 91); --border: rgb(225 225 225); --input: rgb(225 225 225); --ring: rgb(97 28 105); --chart-1: rgb(75 21 76); --chart-2: rgb(97 28 105); --chart-3: rgb(224 33 91); --chart-4: rgb(56 198 240); --chart-5: rgb(49 181 125); --sidebar: rgb(244 240 247); --sidebar-foreground: rgb(29 29 29); --sidebar-primary: rgb(97 28 105); --sidebar-primary-foreground: rgb(255 255 255); --sidebar-accent: rgb(222 211 223); --sidebar-accent-foreground: rgb(75 21 76); --destructive: rgb(224 33 91); --border: rgb(225 225 225); --input: rgb(225 225 225); --ring: rgb(97 28 105); --chart-1: rgb(75 21 76); --chart-2: rgb(97 28 105); --chart-3: rgb(224 33 91); --chart-4: rgb(56 198 240); --chart-5: rgb(49 181 125); --sidebar: rgb(26 29 34); --sidebar-foreground: rgb(232 232 232); --sidebar-primary: rgb(165 89 165); --sidebar-primary-foreground: rgb(255 255 255); --sidebar-accent: rgb(62 48 62); --sidebar-accent-foreground: rgb(232 232 232); --sidebar-border: rgb(44 46 51); --sidebar-ring: rgb(165 89 165); --font-sans: Lato, sans-serif; --font-serif: Merriweather, serif; --font-mono: Roboto Mono, monospace; --radius: 0.5rem; --shadow-2xs: 0 1px 3px 0px rgb(0 0 0 / 0.05); --shadow-xs: 0 1px 3px 0px rgb(0 0 0 / 0.05); --shadow-sm: 0 1px 3px 0px rgb(0 0 0 / 0.10), 0 1px 2px -1px rgb(0 0 0 / 0.10); --shadow: 0 1px 3px 0px rgb(0 0 0 / 0.10), 0 1px 2px -1px rgb(0 0 0 / 0.10); --shadow-md: 0 1px 3px 0px rgb(0 0 0 / 0.10), 0 2px 4px -1px rgb(0 0 0 / 0.10); --shadow-lg: 0 1px 3px 0px rgb(0 0 0 / 0.10), 0 4px 6px -1px rgb(0 0 0 / 0.10); --shadow-xl: 0 1px 3px 0px rgb(0 0 0 / 0.10), 0 8px 10px -1px rgb(0 0 0 / 0.10); --shadow-2xl: 0 1px 3px 0px rgb(0 0 0 / 0.25); } .dark { --background: rgb(26 29 34); --foreground: rgb(232 232 232); --card: rgb(33 36 41); --card-foreground: rgb(232 232 232); --popover: rgb(33 36 41); --popover-foreground: rgb(232 232 232); --primary: rgb(165 89 165); --primary-foreground: rgb(255 255 255); --secondary: rgb(42 46 51); --secondary-foreground: rgb(232 232 232); --muted: rgb(33 36 41); --muted-foreground: rgb(152 152 152); --accent: rgb(62 48 62); --accent-foreground: rgb(232 232 232); --destructive: rgb(224 33 91); --border: rgb(44 46 51); --input: rgb(44 46 51); --ring: rgb(165 89 165); --chart-1: rgb(165 89 165); --chart-2: rgb(56 198 240); --chart-3: rgb(49 181 125); --chart-4: rgb(224 33 91); --chart-5: rgb(237 179 51); --sidebar: rgb(26 29 34); --sidebar-foreground: rgb(232 232 232); --sidebar-primary: rgb(165 89 165); --sidebar-primary-foreground: rgb(255 255 255); --sidebar-accent: rgb(62 48 62); --sidebar-accent-foreground: rgb(232 232 232); --sidebar-border: rgb(44 46 51); --sidebar-ring: rgb(165 89 165); --font-sans: Lato, sans-serif; --font-serif: Merriweather, serif; --font-mono: Roboto Mono, monospace; --radius: 0.5rem; --shadow-2xs: 0 1px 3px 0px rgb(0 0 0 / 0.05); --shadow-xs: 0 1px 3px 0px rgb(0 0 0 / 0.05); --shadow-sm: 0 1px 3px 0px rgb(0 0 0 / 0.10), 0 1px 2px -1px rgb(0 0 0 / 0.10); --shadow: 0 1px 3px 0px rgb(0 0 0 / 0.10), 0 1px 2px -1px rgb(0 0 0 / 0.10); --shadow-md: 0 1px 3px 0px rgb(0 0 0 / 0.10), 0 2px 4px -1px rgb(0 0 0 / 0.10); --shadow-lg: 0 1px 3px 0px rgb(0 0 0 / 0.10), 0 4px 6px -1px rgb(0 0 0 / 0.10); --shadow-xl: 0 1px 3px 0px rgb(0 0 0 / 0.10), 0 8px 10px -1px rgb(0 0 0 / 0.10); --shadow-2xl: 0 1px 3px 0px rgb(0 0 0 / 0.25); }"

## Response snapshot

New feature `001-hr-textbook-frontend` was scaffolded. The `spec.md` file was generated at `specs/001-hr-textbook-frontend/spec.md` with detailed requirements for an interactive Docusaurus-based textbook. A `requirements.md` checklist was also created at `specs/001-hr-textbook-frontend/checklists/requirements.md` to validate the spec quality. The `create-new-feature.ps1` script was temporarily modified and then reverted, and temporary files/directories were cleaned up.

## Outcome

- ✅ Impact: New feature specification and validation checklist created for 'Engineering Humanoid Robotics Textbook (Frontend Only)'.
- 🧪 Tests: N/A
- 📁 Files: 2 files created: specs/001-hr-textbook-frontend/spec.md, specs/001-hr-textbook-frontend/checklists/requirements.md
- 🔁 Next prompts: Proceed with `/sp.plan` for architectural planning or `/sp.clarify` for further specification refinement.
- 🧠 Reflection: N/A

## Evaluation notes (flywheel)

- Failure modes observed: Persistent issues with command-line length limits and string escaping when passing large feature descriptions to PowerShell scripts. This was mitigated by using a temporary file for the feature description and modifying the script to read from it.
- Graders run and results (PASS/FAIL): N/A
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): N/A
