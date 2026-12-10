# Submission Checklist — Assignment 1

CSI-513 Mobile Application Development | Campus Bites Cafe

---

## GitHub (1 mark)

- [ ] Repository link on hard copy: **https://github.com/janiMTS/App-project**
- [ ] Screenshot of the GitHub repo page showing all files (take from browser)
- [ ] Screenshot of the GitHub commits page showing one commit per question

---

## Part A Screenshots (1 mark — only what is shown counts)

Save all screenshots in the `screenshots/` folder, then commit and push.

| File name | What to show |
|---|---|
| `screenshots/q1-list.png` | App with all 5 items listed and "5 items on the menu" |
| `screenshots/q1-empty.png` | Empty array — shows "0 items on the menu" and "No items found" |
| `screenshots/q2-cards.png` | All 5 MenuCards with border, price as "Rs. X", and "No details yet" on French Fries and Samosa |
| `screenshots/q3-order.png` | After tapping 2–3 cards — shows "Items: X" and "Total: Rs. X" updated |
| `screenshots/q3-cleared.png` | After tapping Clear Order — shows "Items: 0" and "Total: Rs. 0" |

### How to take the empty list screenshot (Q1)
1. Open `app/index.js`
2. Change `const menu = [ ... ]` to `const menu = []`
3. Save — app reloads automatically
4. Take the screenshot
5. Restore the 5 items and save again

---

## Part B (attach printed copy)

- [ ] Q4 table printed from `PartB.md` — 4 databases, 5 rows, doc links included
- [ ] Q5 answers printed — one database per data type with reason, offline table, and improved choice

---

## How to commit your screenshots

After saving screenshots in the `screenshots/` folder, run:

```bash
git add screenshots/
git commit -m "Add screenshots"
git push origin master
```

---

## Final check before printing

- [ ] All 5 screenshots taken and saved in `screenshots/`
- [ ] GitHub repo is public and the link opens correctly
- [ ] Every handler name starts with `handle` (handleAddItem, handleClear)
- [ ] All styles use `StyleSheet.create`
- [ ] "No items found" works when menu array is empty
- [ ] MenuCard shows "Rs. X" price and "No details yet" fallback
- [ ] Tapping a card updates Items and Total
- [ ] Clear Order resets both to 0
- [ ] PartB.md is in the repo with Q4 table and Q5 answers
