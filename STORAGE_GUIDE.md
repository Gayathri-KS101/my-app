# Storage System Documentation

## Overview

The storage system organizes all data by date in localStorage under a single key `"ourkulfi-data"`. Each day's data is stored with timestamps and includes both questions and photos.

## File Structure

```
src/lib/storage/
├── index.ts              # Main export file - import from here
├── types.ts              # TypeScript interfaces and constants
├── dateUtils.ts          # Date utility functions
├── questionsStorage.ts   # Question and answers management
└── photosStorage.ts      # Photo storage management
```

## Data Structure

```typescript
// Complete storage format
{
  "2026-02-28": {
    date: "2026-02-28",
    timestamp: 1740700800000,
    questions: [
      {
        herAnswer: "My answer",
        hisAnswer: "His answer",
        photo: "data:image/jpeg;base64,..."
      },
      // ... 14 total question entries
    ],
    photos: [
      {
        image: "data:image/jpeg;base64,...",
        caption: "Our memory caption"
      },
      // ... up to 4 photo entries
    ],
    lastModified: 1740700800000
  },
  "2026-02-27": {
    // ... previous day's data
  }
}
```

## API Usage

### Questions Storage

```typescript
import {
  getCurrentDateQuestions,    // Get today's questions
  saveCurrentDateQuestions,   // Save today's questions
  getQuestionsForDate,        // Get specific date's questions
  saveQuestionsForDate,       // Save specific date's questions
} from "@/lib/storage";

// Example
const answers = getCurrentDateQuestions();
answers[0].herAnswer = "My answer";
saveCurrentDateQuestions(answers);
```

### Photos Storage

```typescript
import {
  getCurrentDatePhotos,        // Get today's photos
  saveCurrentDatePhotos,       // Save today's photos
  getPhotosForDate,            // Get specific date's photos
  savePhotosForDate,           // Save specific date's photos
  updatePhotoAtIndex,          // Update single photo
} from "@/lib/storage";

// Example
updatePhotoAtIndex(0, {
  image: "data:image/jpeg;base64,...",
  caption: "Beautiful moment"
});
```

### Date Utilities

```typescript
import {
  getCurrentDate,              // Returns YYYY-MM-DD
  getTimestamp,                // Returns current timestamp
  formatDate,                  // Format date for display
  getDaysSince,                // Days between date and today
} from "@/lib/storage";

// Example
const today = getCurrentDate(); // "2026-02-28"
const formatted = formatDate(today); // "Friday, February 28, 2026"
const daysSince = getDaysSince("2026-02-25"); // 3
```

### Dashboard Functions

```typescript
import {
  getAllDates,                 // Get all dates with data (sorted newest first)
  getDayData,                  // Get complete day data
  deleteDate,                  // Delete entire day's data
  exportAllData,               // Export all data as JSON string
} from "@/lib/storage";

// Example
const dates = getAllDates(); // ["2026-02-28", "2026-02-27", ...]
const dayData = getDayData("2026-02-28");
```

## Components Using Storage

### QuestionBook.tsx
- Loads questions on mount using `getCurrentDateQuestions()`
- Auto-saves when answers change
- All 14 questions stored per date

### PhotoFrame.tsx
- Loads photos from storage on mount
- Auto-saves when photo or caption changes
- 4 photo frames available

### StorageDashboard.tsx
- Displays all dates with data
- Shows progress for each date
- View all questions and photos for selected date
- Navigate between different days

## Features

✅ **Automatic Save** - Changes auto-save to localStorage
✅ **Date Organization** - Each day's data is separate
✅ **Persistent** - Data survives page refresh
✅ **No Server** - All data stored locally in browser
✅ **Timestamp Tracking** - Know when data was created/modified
✅ **Memory Vault** - Dashboard to view all memories

## Storage Limits

- Browser localStorage typically supports 5-10MB
- Base64 encoded images take ~1.3x more space than original
- Each high-quality photo (~500KB) ≈ 650KB in storage
- Estimated capacity: 7-15 days with 4 photos + answers per day

## Accessing Storage via Console

```javascript
// View all data
localStorage.getItem("ourkulfi-data")

// Parse and view as object
JSON.parse(localStorage.getItem("ourkulfi-data"))

// Clear all data
localStorage.removeItem("ourkulfi-data")

// Export to file (paste in console)
copy(localStorage.getItem("ourkulfi-data"))
```

## Backup & Export

To backup all data:

```javascript
// In browser console
const allData = localStorage.getItem("ourkulfi-data");
const blob = new Blob([allData], { type: "application/json" });
const url = URL.createObjectURL(blob);
const a = document.createElement("a");
a.href = url;
a.download = "ourkulfi-backup.json";
a.click();
```

To restore from backup:

```javascript
// In browser console (after reading backup file)
localStorage.setItem("ourkulfi-data", backupData);
location.reload();
```

## Troubleshooting

### Data not saving?
- Check browser console for errors
- Ensure localStorage is enabled in browser settings
- Check storage quota hasn't been exceeded

### Can't see old dates?
- Open browser DevTools → Application → Local Storage
- Look for key `"ourkulfi-data"`
- All dates should be visible in the JSON

### Want to reset everything?
```javascript
localStorage.removeItem("ourkulfi-data");
location.reload();
```
