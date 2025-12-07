# Quickstart: Localization and Personalization

**Date**: 2025-12-04
**Feature**: `002-urdu-personalization`

This document provides a high-level overview of the implementation steps for the key components of this feature.

## 1. Docusaurus i18n Configuration

1.  **Modify `docusaurus.config.ts`**:
    *   Add an `i18n` configuration object.
    *   Set `defaultLocale` to `'en'`.
    *   Define `locales` as `['en', 'ur']`.
    *   Specify the `localeConfigs` for `en` and `ur` with appropriate labels and direction (e.g., `direction: 'rtl'` for Urdu).

2.  **File Structure**:
    *   Ensure all chapter files exist in both `docs/en/` and `docs/ur/`. The user has stated this is already done.

## 2. Language Toggle Component (`LanguageToggle.jsx`)

1.  **Create the component**: Create a new React component at `src/components/LanguageToggle.jsx`.
2.  **Use Docusaurus Hooks**:
    *   Use the `useDocusaurusContext` hook to get the i18n context.
    *   Use the `useAlternatePageUtils` hook to get the URL for the alternate language page.
3.  **Render the Button**:
    *   The button's text will be conditional based on the current locale (`i18n.currentLocale`).
    *   The `onClick` handler will navigate the user to the alternate language URL.
    *   Apply the specified gradient styles.
4.  **Navbar Icon**:
    *   The Pakistan flag icon will be rendered conditionally in the navbar based on the current locale. This can be done by "swizzling" the Docusaurus navbar component and adding the conditional logic.

## 3. Personalization Components

### `PersonalizationProvider.jsx` (Context)

1.  **Create Context**: Create a `PersonalizationContext` that will store the user's preference object and the functions to update it.
2.  **State Management**: Use `useState` to hold the preferences.
3.  **`useEffect` for `localStorage`**:
    *   On initial load, a `useEffect` hook will read from `localStorage` to initialize the state.
    *   Another `useEffect` hook will watch for changes in the state and write them back to `localStorage`.
    *   A `useEffect` hook will also update a class on the `<html>` or `<body>` element to enable global CSS styling based on preferences.
4.  **Provider Wrapper**: The provider will wrap the root Docusaurus layout.

### `PersonalizationModal.jsx`

1.  **Create the component**: Create a new React component at `src/components/PersonalizationModal.jsx`.
2.  **State**: Manage the modal's visibility (open/closed) and the user's answers to the questions.
3.  **Context**: Use the `PersonalizationContext` to get the function for updating the global preferences.
4.  **Render the Modal**:
    *   The modal will display the three questions with the specified options.
    *   On submit, it will call the context function to save the preferences and then close itself.
5.  **First-time visit logic**: The modal will be shown automatically if no `userPreferences` object is found in `localStorage`.

### `PersonalizeButton.jsx`

1.  **Create the component**: A simple button that, when clicked, opens the `PersonalizationModal`.

## 4. Chapter Template Integration

1.  **Modify Chapter Layout**: The Docusaurus chapter layout/template will be modified ("swizzled").
2.  **Add Buttons**: The `LanguageToggle` and `PersonalizeButton` components will be added to the top of the chapter content area.
3.  **CSS for Content**: Custom CSS will be added (`src/css/custom.css`) to hide/show content based on the global personalization classes (e.g., `.theme-personalized-beginner .advanced-content { display: none; }`).
