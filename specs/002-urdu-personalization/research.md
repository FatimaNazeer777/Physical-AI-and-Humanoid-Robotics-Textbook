# Research: Localization and Personalization Implementation

**Date**: 2025-12-04
**Feature**: `002-urdu-personalization`

This document outlines the decisions made for the technical approach to implementing the localization and personalization features.

## 1. Language Toggle: Docusaurus i18n vs. Custom React State

### Decision
We will use the official **Docusaurus i18n** system for the language toggle feature.

### Rationale
The feature specification requires a language toggle between English and Urdu, with content already structured in parallel directories (`docs/en/` and `docs/ur/`). This structure is the exact convention that the Docusaurus i18n system is built for.

- **Robustness & Maintainability**: The official i18n system is the recommended, fully-supported solution. It handles URL generation, locale detection, and provides React hooks (`useDocusaurusContext`) that simplify accessing the current locale and switching between locales.
- **Efficiency**: It is highly optimized for this purpose and avoids re-inventing functionality that is core to the Docusaurus framework.
- **Future-Proofing**: Using the official i18n system makes it easier to add more languages in the future or integrate with other Docusaurus features.

### Alternatives Considered
- **Custom React State/Context**: This approach would involve creating a custom React Context provider to manage the current language state. While feasible, it would require manually implementing logic to:
  - Dynamically import and render the correct MDX file based on the language state.
  - Manage URL routing to reflect the current language.
  - Persist the language choice.

This would be a less robust, less maintainable, and less performant solution that bypasses the powerful built-in features of the framework.

## 2. Content Personalization: Implementation Strategy

### Decision
We will use a combination of **React's Context API** and **`localStorage`** to manage and apply personalization. A custom React component will handle the visibility logic based on CSS classes.

### Rationale
- **`localStorage`**: As required by the specification, `localStorage` is the appropriate client-side solution for persisting the user's personalization choices across sessions without needing a backend.
- **React Context**: A React Context (`PersonalizationContext`) will provide a clean and efficient way to make the user's personalization settings available to all components within the application. This avoids prop-drilling.
- **CSS Classes**: Using CSS classes (e.g., `.hide-for-beginner`, `.show-for-advanced`) to toggle content visibility is a simple and effective method. A root-level class on the `<html>` or `<body>` tag managed by a `useEffect` hook in the `PersonalizationContext` provider will allow for simple CSS rules to hide/show content globally.

### Alternatives Considered
- **Direct DOM Manipulation**: Directly adding/removing elements from the DOM would be less efficient and would conflict with React's virtual DOM, leading to unpredictable behavior.
- **Conditional Rendering in MDX**: While possible to add many `if/else` blocks inside the MDX files, this would clutter the content files and mix logic with presentation excessively. A CSS-based approach is cleaner and separates concerns more effectively.
