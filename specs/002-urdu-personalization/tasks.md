# Actionable Tasks for: Textbook Localization and Personalization

**Branch**: `002-urdu-personalization` | **Date**: 2025-12-04
**Input Spec**: [spec.md](spec.md)
**Input Plan**: [plan.md](plan.md)

## Phase 1: Setup

- [X] T001 Configure Docusaurus i18n in `false/my-website/docusaurus.config.ts` to support English ('en') and Urdu ('ur') locales.

## Phase 2: Foundational (Personalization Context)

- [X] T002 Create the React context for personalization in `false/my-website/src/components/Personalization/PersonalizationProvider.jsx`. This will manage reading from and writing to `localStorage`.
- [X] T003 [P] Add global CSS classes and styles for personalization in `false/my-website/src/css/custom.css` to toggle content visibility.
- [X] T004 Wrap the entire application with the `PersonalizationProvider`. This likely involves swizzling the root component via `false/my-website/src/theme/Root.js`.

## Phase 3: User Story 1 - Language Switching

- **Goal**: Users can instantly switch between English and Urdu versions of any chapter.
- **Independent Test**: Navigate to any chapter, click the language toggle, and verify the content and button text change instantly. A Pakistan flag icon should appear in the navbar in the Urdu version.

### Implementation Tasks

- [X] T005 [US1] Create the `LanguageToggle.jsx` component in `false/my-website/src/components/LanguageToggle.jsx` that uses Docusaurus's i18n hooks to switch locales.
- [X] T006 [US1] Swizzle the Docusaurus `DocItem/Layout` component to add the `LanguageToggle` button to the top of all chapter pages.
- [X] T007 [US1] [P] Swizzle the Docusaurus `Navbar` component to add the conditional Pakistan flag icon when the 'ur' locale is active.

## Phase 4: User Story 2 - Content Personalization

- **Goal**: Users can answer questions to receive a personalized version of the content.
- **Independent Test**: On a fresh visit, answer the 3 questions in the modal and verify that content sections hide/show correctly and the choices persist.

### Implementation Tasks

- [X] T008 [US2] Create the `PersonalizationModal.jsx` component in `false/my-website/src/components/Personalization/PersonalizationModal.jsx`.
- [X] T009 [US2] [P] Create the `PersonalizeButton.jsx` component in `false/my-website/src/components/Personalization/PersonalizeButton.jsx`.
- [X] T010 [US2] Add the `PersonalizeButton` to the swizzled `DocItem/Layout` component from task T006.
- [X] T011 [US2] Implement the logic within the `PersonalizationProvider` (T002) to show the `PersonalizationModal` automatically on a user's first visit.
- [X] T012 [US2] Add the "Customized for you" badge to the UI, making it visible after personalization is complete.

## Phase 5: Polish & Cross-Cutting Concerns

- [X] T013 [P] Review and apply all final UI styling requirements from the spec, including gradients, hover effects, and mobile responsiveness for the new buttons.
- [X] T014 Manually test the complete end-to-end user flow for both features across multiple chapters.
- [X] T015 Verify that the application works offline after the initial load.

## Dependencies

- **User Story 1** and **User Story 2** are largely independent and can be worked on in parallel after Phase 2 is complete.
- **T006** and **T010** both modify the same swizzled component, so they should be coordinated.

## Parallel Execution

- **After T004**:
  - Work on User Story 1 (T005, T006, T007) can begin.
  - Work on User Story 2 (T008, T009, T010, T011, T012) can begin.
- The UI polishing tasks (T013, T014, T015) should be done last.

## Implementation Strategy

The recommended approach is to implement one user story at a time to deliver value incrementally.

1.  **MVP Scope**: Complete all tasks for **User Story 1 (Language Switching)** first. This delivers a complete, high-value feature.
2.  **Second Increment**: Complete all tasks for **User Story 2 (Content Personalization)**.
3.  **Final Polish**: Complete the final polishing and testing phase.
