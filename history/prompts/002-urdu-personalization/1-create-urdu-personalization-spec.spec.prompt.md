---
id: 1
title: Create Urdu Personalization Spec
stage: spec
date: 2025-12-04
surface: "agent"
model: "Gemini"
feature: "002-urdu-personalization"
branch: "002-urdu-personalization"
user: "User"
command: "/sp.specify"
labels: [spec, localization, personalization]
links:
  spec: "specs/002-urdu-personalization/spec.md"
  ticket: null
  adr: null
  pr: null
files:
  - "specs/002-urdu-personalization/spec.md"
  - "specs/002-urdu-personalization/checklists/requirements.md"
tests:
  - "none"
---

## Prompt

Update the existing Physical AI & Humanoid Robotics Docusaurus textbook with two bonus features (50 + 50 = 100 extra points): Feature 1: Urdu Translation Toggle - Every chapter has both English and Urdu versions already generated as separate MDX files: Example: docs/en/01-intro.mdx → docs/ur/01-intro-urdu.mdx Similarly for all 14 chapters (intro + 13 weeks) - At the top of every chapter, add a big beautiful gradient button: "اردو میں پڑھیں / Read in Urdu" - When clicked → instantly switch to the Urdu version of the same chapter (no API, just route change) - When Urdu version is active, show button "Read in English / انگریزی میں پڑھیں" - Use Docusaurus i18n (or simple React state + parallel folder structure) - Keep same URL structure: /docs/chapter-01 → automatically detect language and show correct file - Button style: gradient purple→pink, rounded, hover scale effect Feature 2: Content Personalization - At chapter start, second big gradient button: "Personalize Content" - On first visit, show a small popup/modal with exactly these 3 questions: 1. Software experience? → Beginner / Intermediate / Advanced 2. Hardware access? → Powerful RTX PC / Jetson / Cloud only / None 3. Robotics experience? → None / Basic / Expert - Answers saved in localStorage (no backend needed) - Based on answers: • Beginner → hide all <details> blocks with class="advanced", simplify some paragraphs (pre-written simpler versions) • Advanced → show everything + extra "Pro Tips" and "Optimization" sections • No hardware → show extra cloud simulation instructions - Use simple CSS classes + React useEffect to toggle visibility - Personalization persists across all chapters and sessions UI Requirements (already modern gradient theme): - Both buttons side-by-side at chapter top, full width on mobile - Use Tailwind or custom CSS with 2025 gradients (#667eea → #764ba2 → #f093fb) - Hover animations, mobile responsive - When Urdu is active → show small Pakistan flag icon in navbar - When personalized → show small "Customized for you" badge Acceptance Criteria (must be visible in 90-sec demo video): - Click Urdu button → entire chapter instantly becomes perfect Urdu - Click Personalize → answer 3 questions → content instantly changes (sections hide/show) - Works offline after first load - No external API calls (everything static/pre-built) Output: Generate updated folder structure showing en/ and ur/ folders, example of one chapter pair (01-intro.mdx + 01-intro-urdu.mdx), LanguageToggle.jsx component, PersonalizationModal.jsx component, and updated _template.mdx that every chapter uses with both buttons working perfectly.

## Response snapshot

Successfully created the feature specification for 'urdu-personalization' on branch '002-urdu-personalization'. The specification is located at 'specs/002-urdu-personalization/spec.md'. A requirements checklist has also been created. All clarification points have been resolved. The project is ready for the next phase.

## Outcome

- ✅ Impact: The feature specification for textbook localization and personalization has been created and is ready for planning.
- 🧪 Tests: No tests were run.
- 📁 Files: 
  - `specs/002-urdu-personalization/spec.md` (created)
  - `specs/002-urdu-personalization/checklists/requirements.md` (created)
- 🔁 Next prompts: `/sp.plan`
- 🧠 Reflection: The initial attempt to use the PowerShell script failed due to argument parsing with a complex string. Manually creating the branch and files was a successful workaround. The clarification loop with the user was handled by making a reasonable default choice when the user did not provide a specific answer.

## Evaluation notes (flywheel)

- Failure modes observed: PowerShell script argument parsing.
- Graders run and results (PASS/FAIL): n/a
- Prompt variant (if applicable): n/a
- Next experiment (smallest change to try): n/a
