# Part B: Where Should the Cafe Keep Its Data?

---

## Q4: Know Your Databases

| | **AsyncStorage** | **SQLite (expo-sqlite)** | **Supabase** | **Firebase Firestore** |
|---|---|---|---|---|
| **Docs link** | https://docs.expo.dev/versions/latest/sdk/async-storage/ | https://docs.expo.dev/versions/latest/sdk/sqlite/ | https://supabase.com/docs/guides/database/overview | https://firebase.google.com/docs/firestore |
| **Storage structure** | NoSQL, key-value pairs | SQL, tabular rows | SQL, tabular (Postgres) | NoSQL, documents & collections |
| **Data it handles best** | Simple, flexible values | Structured, relational data | Structured, relational data | Flexible, nested objects |
| **Offline support** | Yes, always offline | Yes, always offline | No, needs internet | Yes, built-in offline cache |
| **Ideal use case** | Small settings, tokens | Local structured queries | Backend with SQL queries | Real-time syncing apps |
| **Scalability** | Low, phone only | Low, phone only | High, cloud Postgres | High, auto cloud scale |

---

## Q5: Decide for the Cafe

### Database chosen for each data type

**a) Menu and prices (owner changes daily)**
- **Database: Supabase**
- Reason: Supabase is a cloud SQL database (see row: "Structured, relational data"). The owner updates prices from anywhere, and all students instantly see the latest menu.

**b) Student's favourite items (stay on the phone)**
- **Database: AsyncStorage**
- Reason: AsyncStorage stores key-value data offline on the phone (see row: "Yes, always offline"). Favourites are personal to each phone and do not need a server.

**c) The cart before the order is placed**
- **Database: AsyncStorage**
- Reason: The cart is temporary and belongs to one phone. AsyncStorage keeps it alive between app restarts without needing internet (see row: "Yes, always offline").

**d) Confirmed orders (cafe staff must see)**
- **Database: Supabase**
- Reason: Confirmed orders must be shared between the student's phone and the cafe counter. Supabase is cloud-hosted (see row: "High, cloud Postgres"), so staff can see every order in real time.

**e) Student's login session**
- **Database: AsyncStorage**
- Reason: A login token is a small key-value item. AsyncStorage stores it locally on the phone (see row: "NoSQL, key-value pairs") and loads it instantly when the app opens, with no network needed.

---

### What happens if the cafe's internet is down for one hour?

| Data | Database chosen | Works offline? |
|---|---|---|
| a) Menu and prices | Supabase | ❌ STOPS — Supabase needs internet |
| b) Favourite items | AsyncStorage | ✅ WORKS — stored on the phone |
| c) Cart | AsyncStorage | ✅ WORKS — stored on the phone |
| d) Confirmed orders | Supabase | ❌ STOPS — Supabase needs internet |
| e) Login session | AsyncStorage | ✅ WORKS — token is on the phone |

So **b, c, and e** still work. **a and d** stop when the internet is down.

---

### Change one choice to reduce what stops

**Change (a) Menu and prices: Supabase → SQLite**

**New choice: SQLite (expo-sqlite)**

**Reason:**
Right now the menu stops working when the internet is down because Supabase is cloud-only.
If we store the menu in SQLite on the phone, students can still see the menu and prices even with no internet.
The cafe owner would update the menu in Supabase on the server, and the app would sync the new prices into SQLite whenever the internet comes back.
This way the menu is always readable on the phone, and only **d (confirmed orders)** stops during an outage — one thing stops instead of two.
