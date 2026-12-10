# Campus Bites Cafe

**Assignment 1 – CSI-513 Mobile Application Development**
BS 5th Bridging | Individual Work | 10 Marks

---

## How to Run

1. Make sure you have **Node.js** and **Expo Go** (on your phone) installed.
2. Open a terminal in the project folder and run:

```bash
npm install
npx expo start --clear
```

3. Scan the QR code with the **Expo Go** app on your phone.
4. Make sure your phone and PC are on the **same Wi-Fi network**.

---

## Project Structure

```
app/
  _layout.js        → Expo Router root layout (Stack navigator)
  index.js          → Main screen (FlatList, state, order total)
components/
  MenuCard.js       → Reusable card component for each menu item
screenshots/        → App screenshots for submission
PartB.md            → Part B written answers (Q4 and Q5)
README.md           → This file
SUBMISSION_CHECKLIST.md → What to print and submit
```

---

## Features

### Part A — Menu App

- **Q1:** Cafe name heading, 5 menu items in a `FlatList`, item count using `menu.length`, "No items found" for empty array
- **Q2:** `MenuCard` component with visible border, `borderRadius`, padding, price as "Rs. X", "No details yet" fallback
- **Q3:** Tap any card to add it to the order — `itemCount` and `total` update live; **Clear Order** button (`handleClear`) resets both to zero

### Part B — Database Decisions

- **Q4:** Comparison table of AsyncStorage, SQLite, Supabase, Firebase Firestore
- **Q5:** Database chosen for each of the 5 data types, offline analysis, and one improved choice

---

## Rules Followed

- All styles use `StyleSheet.create` — no inline style objects
- Every button handler starts with `handle` (e.g. `handleAddItem`, `handleClear`)
- Only `useState` hook used — no external state libraries
- JavaScript only — no TypeScript
- One commit per question on GitHub

---

## Repository

https://github.com/janiMTS/App-project
