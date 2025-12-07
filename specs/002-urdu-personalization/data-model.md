# Data Model: User Preferences

**Date**: 2025-12-04
**Feature**: `002-urdu-personalization`

This document defines the data structure for storing user personalization preferences on the client-side.

## Entity: `userPreferences`

This entity represents the reader's choices for content personalization. It is a simple key-value store that will be saved as a JSON object in the browser's `localStorage`.

**Storage**: Client-side `localStorage` under the key `docusaurus.userPreferences`.

### Attributes

| Attribute | Type | Description | Allowed Values |
|---|---|---|---|
| `softwareExperience` | String | The user's self-reported software experience level. | `"Beginner"`, `"Intermediate"`, `"Advanced"` |
| `hardwareAccess` | String | The user's access to physical hardware. | `"Powerful RTX PC"`, `"Jetson"`, `"Cloud only"`, `"None"` |
| `roboticsExperience` | String | The user's self-reported robotics experience level. | `"None"`, `"Basic"`, `"Expert"` |

### Example JSON Structure

```json
{
  "softwareExperience": "Beginner",
  "hardwareAccess": "Cloud only",
  "roboticsExperience": "Basic"
}
```

### State Transitions
- **Creation**: The object is created and saved to `localStorage` when a user submits their answers in the personalization modal for the first time.
- **Update**: The object is updated in `localStorage` whenever a user changes their answers by re-submitting them through the personalization modal.
- **Deletion**: The data can be cleared if the user clears their browser's site data. There is no in-app mechanism for explicit deletion required by the current spec.
