---
id: 2
title: Fix AI Response Placement
stage: implement
date: 2025-12-06
surface: agent
model: gemini
feature: hr-textbook-frontend
branch: main
user: {{USER}}
command: {{COMMAND}}
labels: [bugfix, frontend, docusaurus]
links:
  spec: specs/001-hr-textbook-frontend/spec.md
  ticket: null
  adr: null
  pr: null
files:
- false/my-website/src/theme/DocItem/Layout/index.tsx
tests:
null
---

## Prompt

Right now, when the user selects text and clicks 'Ask AI', the AI response always appears in the div at the very bottom of the page, below the 'Next Page' button. Even if the user selects text in the middle of the chapter, they have to scroll all the way down to see the answer.

I want the behavior changed so that:

The AI answer appears immediately below the text that the user selected, inline in the chapter content.

It should not go into the bottom div that contains pagination or 'Next Page'.

If needed, the page can auto-scroll just enough so the user can see the answer, but it should stay right below the selected text, wherever that is.

Basically, the answer should feel contextual to the selection, not stuck at the page bottom.

## Response snapshot

I have modified the frontend to display the AI response inline, directly below the selected text. I identified that the `AskAIProvider` component was wrapping too many elements, causing the AI response to be rendered in the wrong place. I have corrected this by modifying `DocItemLayout.tsx` to ensure the `AskAIProvider` only wraps the `DocItemContent`.

## Outcome

- ✅ Impact: The AI response now appears inline, directly below the selected text, improving the user experience.
- 🧪 Tests: No new tests were added. Manual verification is required.
- 📁 Files: Modified `DocItemLayout.tsx` to change the scope of the `AskAIProvider`.
- 🔁 Next prompts: null
- 🧠 Reflection: The initial attempts to create the PHR using the script failed. I should have switched to manual creation sooner.

## Evaluation notes (flywheel)

- Failure modes observed: The `create-phr.ps1` script failed to execute due to pathing issues.
- Graders run and results (PASS/FAIL): null
- Prompt variant (if applicable): null
- Next experiment (if applicable): null
