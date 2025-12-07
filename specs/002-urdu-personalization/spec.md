# Feature Specification: Textbook Localization and Personalization

**Feature Branch**: `002-urdu-personalization`
**Created**: 2025-12-04
**Status**: Draft
**Input**: User description: "Update the existing Physical AI & Humanoid Robotics Docusaurus textbook with two bonus features (50 + 50 = 100 extra points): Feature 1: Urdu Translation Toggle - Every chapter has both English and Urdu versions already generated as separate MDX files: Example: docs/en/01-intro.mdx → docs/ur/01-intro-urdu.mdx Similarly for all 14 chapters (intro + 13 weeks) - At the top of every chapter, add a big beautiful gradient button: "اردو میں پڑھیں / Read in Urdu" - When clicked → instantly switch to the Urdu version of the same chapter (no API, just route change) - When Urdu version is active, show button "Read in English / انگریزی میں پڑھیں" - Use Docusaurus i18n (or simple React state + parallel folder structure) - Keep same URL structure: /docs/chapter-01 → automatically detect language and show correct file - Button style: gradient purple→pink, rounded, hover scale effect Feature 2: Content Personalization - At chapter start, second big gradient button: "Personalize Content" - On first visit, show a small popup/modal with exactly these 3 questions: 1. Software experience? → Beginner / Intermediate / Advanced 2. Hardware access? → Powerful RTX PC / Jetson / Cloud only / None 3. Robotics experience? → None / Basic / Expert - Answers saved in localStorage (no backend needed) - Based on answers: • Beginner → hide all <details> blocks with class="advanced", simplify some paragraphs (pre-written simpler versions) • Advanced → show everything + extra "Pro Tips" and "Optimization" sections • No hardware → show extra cloud simulation instructions - Use simple CSS classes + React useEffect to toggle visibility - Personalization persists across all chapters and sessions UI Requirements (already modern gradient theme): - Both buttons side-by-side at chapter top, full width on mobile - Use Tailwind or custom CSS with 2025 gradients (#667eea → #764ba2 → #f093fb) - Hover animations, mobile responsive - When Urdu is active → show small Pakistan flag icon in navbar - When personalized → show small "Customized for you" badge Acceptance Criteria (must be visible in 90-sec demo video): - Click Urdu button → entire chapter instantly becomes perfect Urdu - Click Personalize → answer 3 questions → content instantly changes (sections hide/show) - Works offline after first load - No external API calls (everything static/pre-built) Output: Generate updated folder structure showing en/ and ur/ folders, example of one chapter pair (01-intro.mdx + 01-intro-urdu.mdx), LanguageToggle.jsx component, PersonalizationModal.jsx component, and updated _template.mdx that every chapter uses with both buttons working perfectly."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Language Switching (Priority: P1)

As a reader, I want to instantly switch between the English and Urdu versions of any textbook chapter so I can read the content in my preferred language.

**Why this priority**: This provides core accessibility and localization, making the textbook available to a wider, bilingual audience.

**Independent Test**: This can be tested by navigating to any chapter, clicking the language toggle button, and verifying that the content and button text change instantly without a full page reload.

**Acceptance Scenarios**:

1.  **Given** a user is viewing a chapter in English, **When** they click the "اردو میں پڑھیں / Read in Urdu" button, **Then** the chapter content immediately displays the Urdu version, and the button text changes to "Read in English / انگریزی میں پڑھیں".
2.  **Given** a user is viewing a chapter in Urdu, **When** they click the "Read in English / انگریزی میں پڑھیں" button, **Then** the chapter content immediately displays the English version, and the button text changes to "اردو میں پڑھیں / Read in Urdu".
3.  **Given** a user is viewing a chapter in Urdu, **Then** a small Pakistan flag icon is visible in the navigation bar.
4.  **Given** a user is viewing a chapter in English, **Then** the Pakistan flag icon is not visible in the navigation bar.

---

### User Story 2 - Content Personalization (Priority: P2)

As a reader, I want to answer a few questions about my background to get a personalized version of the textbook content that matches my skill level and resources.

**Why this priority**: This enhances the learning experience by tailoring content complexity and focus, making it more effective for different user profiles.

**Independent Test**: This can be tested by visiting a chapter for the first time, answering the personalization questions in the modal, and verifying that specific content sections appear or disappear based on the answers provided.

**Acceptance Scenarios**:

1.  **Given** a user visits any chapter for the first time, **When** the page loads, **Then** a modal appears with three specific questions about their experience.
2.  **Given** the personalization modal is open, **When** the user answers the questions and confirms, **Then** the modal closes, the answers are saved, and the content on the page updates according to their selections.
3.  **Given** a user has selected "Beginner" for software experience, **When** they view a chapter, **Then** all content within `<details>` blocks with the class "advanced" is hidden.
4.  **Given** a user has selected "Advanced" for software experience, **When** they view a chapter, **Then** all content is visible, including extra "Pro Tips" and "Optimization" sections.
5.  **Given** a user has selected "Cloud only" or "None" for hardware access, **When** they view a chapter, **Then** extra instructions for cloud-based simulations are visible.
6.  **Given** a user has personalized their content, **Then** their choices persist across all chapters and future visits.
7.  **Given** a user has personalized their content, **Then** a small "Customized for you" badge is visible in the UI.

### Edge Cases

-   What happens if a user's browser has `localStorage` disabled? The personalization feature will not work; the system should gracefully default to the standard, non-personalized content.
-   How does a user change their personalization settings after the first time? The "Personalize Content" button will re-open the modal, allowing users to change their answers.
-   What happens if a chapter is missing an Urdu or English version? The language toggle button for the missing language should be disabled or hidden for that chapter.

## Requirements *(mandatory)*

### Functional Requirements

-   **FR-001**: The system MUST provide a button on each chapter page to toggle between English and Urdu content.
-   **FR-002**: The system MUST display a modal with three specific personalization questions on a user's first visit to a chapter.
-   **FR-003**: The system MUST save the user's personalization answers in the browser's `localStorage`.
-   **FR-004**: The system MUST dynamically alter the displayed content based on the saved personalization answers.
-   **FR-005**: The system MUST show a Pakistan flag icon in the navigation bar when the Urdu language is active.
-   **FR-006**: The system MUST show a "Customized for you" badge after the user has personalized the content.
-   **FR-007**: The system MUST maintain the user's language and personalization preferences across all chapters and sessions.
-   **FR-008**: All language switching and content personalization MUST occur client-side without any external API calls.
-   **FR-009**: The "Personalize Content" button MUST re-open the personalization modal on subsequent visits to allow for re-configuration.

### Key Entities *(include if feature involves data)*

-   **User Preferences**: Represents the reader's choices for content personalization.
    -   Attributes: `softwareExperience` (Beginner, Intermediate, Advanced), `hardwareAccess` (Powerful RTX PC, Jetson, Cloud only, None), `roboticsExperience` (None, Basic, Expert).

## Success Criteria *(mandatory)*

### Measurable Outcomes

-   **SC-001**: Clicking the language toggle button MUST switch the chapter's displayed language in under 500 milliseconds.
-   **SC-002**: After a user answers the personalization questions, the content on the page MUST update to reflect their choices in under 500 milliseconds.
-   **SC-003**: The feature MUST function correctly when the device is offline, after the initial page load.
-   **SC-004**: 100% of the 14 chapters' content is available in both English and Urdu.
-   **SC-005**: User personalization and language choices MUST persist across at least 99% of user sessions.