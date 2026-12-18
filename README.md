# quicktrack-expense-tracker

A MERN stack expense tracker built for the Frigga Cloud Labs technical assessment[cite: 14].

## Setup & Run

### Backend (Port 5000)
1. Copy `backend/.env.example` to `backend/.env` and set `PORT=5000` and `MONGO_URI`.
2. Install & start:
   ```bash
   npm --prefix backend install
   npm --prefix backend start
Frontend (Port 3001)
Install & start:

Bash
npm --prefix frontend install
npm --prefix frontend start
Open http://localhost:3001/.


### 2. Commit, Merge to `main`, and Push (in that bottom Terminal)
Run these lines one at a time (or paste together):
```text
git status
git add .
git commit -m "Fix ExpenseList, BrowserRouter, and update README"
git checkout main
git merge code0/quicktrack-mern
git push origin main