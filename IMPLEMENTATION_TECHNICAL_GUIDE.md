# 🔧 Implementation Details: Question Book + Cupid Quizzes

## Architecture Overview

```
QuestionBook (Main Component)
├── State Management
│   ├── currentPage (0-14, 14 = final page)
│   ├── direction (1 or -1 for animation)
│   └── allAnswers (fetched from storage)
│
├── QuestionPage (Sub-component)
│   ├── State
│   │   ├── showAmmuAnswer (boolean)
│   │   ├── hisAnswer (string)
│   │   ├── displayedText (for typewriter)
│   │   ├── showQuiz (boolean)
│   │   └── hearts (animation array)
│   │
│   ├── Effects
│   │   ├── Load His Answer from storage on mount
│   │   └── Typewriter animation when Ammu answer revealed
│   │
│   └── UI
│       ├── Question display
│       ├── "🎯 Reveal Ammu's Answer" button
│       ├── Ammu's answer (hidden until quiz success)
│       ├── His answer textarea (slides in after reveal)
│       └── CupidQuizModal (opens on Reveal click)
│
└── Navigation
    ├── Previous button (disabled on page 0)
    ├── Page indicator
    └── Next button (disabled on final page)
```

---

## Component: CupidQuizModal

### Props
```typescript
interface CupidQuizModalProps {
  pageIndex: number;           // 0-13 to fetch from CUPID_QUIZ
  isOpen: boolean;             // Controls visibility
  onClose: () => void;         // Called to close modal
  onSuccess: () => void;       // Called when quiz answered correctly
}
```

### State Machine
```
State: "SELECTING"
├─ User can click options
├─ Option highlights with border-primary
├─ Submit button available
└─ Cancel button available
    ↓
(User clicks Submit with selection)
    ↓
State: "SUBMITTED"
├─ Check: selectedAnswer === quiz.correctAnswer
│
├─ IF CORRECT:
│   ├─ setIsCorrect(true)
│   ├─ Show: ✨ "Cupid approves! 💕"
│   ├─ After 1.5s: onSuccess() + onClose()
│   ├─ Reset state
│   └─ Return to parent
│
└─ IF WRONG:
    ├─ setIsCorrect(false)
    ├─ Show: ❌ "Not quite! 🎯"
    ├─ Display: "The correct answer was: [option]"
    ├─ Buttons: Skip | Retry 🔄
    └─ Retry → Reset to "SELECTING"
```

### Styling
```
Modal Overlay: fixed inset-0 z-50 bg-black/40 backdrop-blur-sm
Modal Box:     bg-gradient-to-br from-pink-50 to-purple-50
               dark:from-slate-900 dark:to-slate-800
               rounded-2xl p-8 max-w-md shadow-2xl

Option Buttons: border-2 rounded-xl p-4
                Selected: border-primary bg-primary/10
                Unselected: border-border bg-muted/30
```

---

## Component: QuestionPage

### Input Flow
```
User clicks "🎯 Reveal Ammu's Answer"
    ↓
showQuiz = true
    ↓
CupidQuizModal renders with pageIndex
    ↓
User answers quiz
    ↓
Quiz correct?
├─ YES: onSuccess() called
│        ├─ showAmmuAnswer = true
│        ├─ Typewriter effect starts
│        ├─ "His Answer" textarea slides in
│        └─ Modal closes
│
└─ NO: Modal shows retry option
       (User can retry, skip, or close)
```

### Typewriter Animation Logic
```typescript
useEffect(() => {
  if (showAmmuAnswer && ammuAnswer) {
    let i = 0;
    setDisplayedText("");
    const interval = setInterval(() => {
      setDisplayedText(ammuAnswer.text.slice(0, i + 1));
      i++;
      if (i >= ammuAnswer.text.length) clearInterval(interval);
    }, 25); // 25ms per character = ~40 chars/sec
    
    return () => clearInterval(interval); // Cleanup
  }
}, [showAmmuAnswer, ammuAnswer]);
```

### Save His Answer
```typescript
handleHisSubmit = () => {
  TextFileStorage.updateAnswer(
    index,                    // Page index (0-13)
    ammuAnswer.text,          // Ammu's answer (pre-written)
    hisAnswer                 // His typed response
  );
  
  // Add floating heart animation
  setHearts([...hearts, Date.now()]);
  setTimeout(() => setHearts(h => h.slice(1)), 1500);
};
```

---

## Data Flow Diagram

```
                    ┌─────────────────────┐
                    │ LocalStorage        │
                    │ KEY: ourkulfi-data-v2│
                    └──────────┬──────────┘
                               │
                    ┌──────────▼─────────┐
                    │ TextFileStorage    │
                    │ (Storage utility)  │
                    └──────────┬─────────┘
                               │
              ┌────────────────┼────────────────┐
              │                │                │
        ┌─────▼──────┐  ┌─────▼──────┐  ┌──────▼────┐
        │ getAnswer() │  │ updateAnswer│  │getAllAnswers
        │ (load)      │  │ (save)      │  │ (fetch all)
        └─────┬──────┘  └─────┬──────┘  └──────┬─────┘
              │                │                │
              │       ┌────────▼──────────────┐ │
              └──────▶│ QuestionPage          │◀┘
                      │ Component State       │
                      └──────────┬────────────┘
                                 │
                    ┌────────────▼──────────┐
                    │ UI Re-render          │
                    │ - hisAnswer field     │
                    │ - displayedText       │
                    │ - Progress bar        │
                    └───────────────────────┘
```

---

## Storage Schema

### File Path
```
localStorage['ourkulfi-data-v2'][YYYY-MM-DD][pageIndex]
```

### Data Structure
```json
{
  "2026-02-28": {
    "0": {
      "herAnswer": "നീ എന്റെ ഓരോ സ്വപ്നത്തിലും കയറിയിരുന്നു...",
      "hisAnswer": "I was waiting for you too"
    },
    "1": {
      "herAnswer": "എവിടെയായിരുന്നു നീ?...",
      "hisAnswer": "Everywhere you weren't"
    },
    // ... "2" through "13"
  }
}
```

### Data Types
- `herAnswer`: string - From `AMMU_ANSWERS[index].text`
- `hisAnswer`: string - User typed in textarea

---

## Key Functions

### TextFileStorage.getAnswer(index)
```typescript
// Returns: { herAnswer: string, hisAnswer: string }
// If no data: { herAnswer: "", hisAnswer: "" }
const saved = TextFileStorage.getAnswer(5);
console.log(saved.herAnswer); // Pre-written Ammu answer
console.log(saved.hisAnswer);  // His response
```

### TextFileStorage.updateAnswer(index, herAnswer, hisAnswer)
```typescript
// Saves both answers to storage for the date
TextFileStorage.updateAnswer(5, ammuText, "My response here");
```

### TextFileStorage.getAllAnswers()
```typescript
// Returns array of all answers for today
const answers = TextFileStorage.getAllAnswers();
const completed = answers.filter(a => a.hisAnswer?.trim()).length;
// completed = 3/14
```

---

## Animation Specifications

### Page Transitions
```typescript
const variants = {
  enter: (direction) => ({
    x: direction > 0 ? 300 : -300,      // Slide in from right/left
    opacity: 0,                          // Fade in
    rotateY: direction > 0 ? 15 : -15,  // 3D rotation
  }),
  center: {
    x: 0,
    opacity: 1,
    rotateY: 0,
  },
  exit: (direction) => ({
    x: direction > 0 ? -300 : 300,      // Slide out right/left
    opacity: 0,
    rotateY: direction > 0 ? -15 : 15,
  }),
};

<motion.div
  variants={variants}
  initial="enter"
  animate="center"
  exit="exit"
  transition={{ duration: 0.4 }}
/>
```

### Answer Reveal
```typescript
<motion.div
  initial={{ opacity: 0, scale: 0.95 }}  // Start small & transparent
  animate={{ opacity: 1, scale: 1 }}    // Full size & opaque
  className="..." // Gradient background
>
  {/* Content reveals with typewriter effect */}
</motion.div>
```

### His Answer Slide-In
```typescript
<motion.div
  initial={{ opacity: 0, y: 10 }}       // Start hidden below
  animate={{ opacity: 1, y: 0 }}        // Slide up & fade in
  className="..."
/>
```

### Floating Hearts on Save
```typescript
<motion.span
  initial={{ opacity: 1, y: 0 }}
  animate={{ opacity: 0, y: -80 }}      // Float up & fade out
  transition={{ duration: 1.5 }}
>
  💗
</motion.span>
```

---

## Error Handling

### Quiz Modal
```typescript
// What if pageIndex is invalid?
if (pageIndex < 0 || pageIndex >= CUPID_QUIZ.length) return null;

// What if user has no selection on submit?
if (selectedAnswer === null) return; // Button disabled anyway
```

### QuestionPage
```typescript
// What if AMMU_ANSWERS doesn't have this index?
const ammuAnswer = AMMU_ANSWERS[index];
// Always exists because we have exactly 14 questions & 14 answers

// What if typewriter animation runs on unmount?
useEffect(() => {
  // ... animation code ...
  return () => clearInterval(interval); // Cleanup prevents memory leak
}, [showAmmuAnswer, ammuAnswer]);
```

---

## Performance Considerations

1. **Memoization**: QuestionPage re-renders on page change (index prop changes)
2. **Cleanup**: Typewriter interval cleared on unmount
3. **Storage**: localStorage calls are synchronous (fast for small data)
4. **Animation**: Framer Motion optimizes with `initial` + `animate` + `exit`
5. **Modal**: Rendered conditionally with `AnimatePresence`

---

## Testing Scenarios

### Happy Path
1. ✅ Load Question 1
2. ✅ Click "Reveal Ammu's Answer"
3. ✅ Select correct quiz answer
4. ✅ Submit quiz
5. ✅ See ✨ success message
6. ✅ Modal closes
7. ✅ Ammu's answer reveals with typewriter
8. ✅ His answer textarea appears
9. ✅ Type response and save
10. ✅ Progress updates

### Edge Cases
- **Quiz Retry**: Answer wrong, select correct, retry succeeds
- **Modal Skip**: After wrong answer, click Skip (doesn't reveal answer)
- **Page Navigation**: Navigate away before saving His answer (data not lost)
- **Storage Persistence**: Refresh page, all data still there
- **Malayalam Input**: Type Malayalam in His answer, saves correctly

---

## Future Enhancements (If Needed)

1. **Randomize Quiz**: Use different question order (currently fixed 0-13)
2. **Hints**: Add optional hints for quiz questions
3. **Skip Counter**: Track how many times quiz was skipped
4. **Difficulty Levels**: Easy/Medium/Hard mode selection
5. **Leaderboard**: Track which questions were easiest/hardest
6. **Export**: Download all answers as PDF or text file
7. **Analytics**: Track time spent on each question
8. **Daily Questions**: Different 14 questions each day

---

**File Sizes**:
- cupidQuestions.ts: ~4KB
- CupidQuizModal.tsx: ~5KB
- QuestionBook.tsx: ~8KB

**Build Impact**: +2 modules (now 2083 vs previous 2081)
