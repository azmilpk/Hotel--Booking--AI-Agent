# 🚀 Git & GitHub Cheat Sheet — RoamAI Project

> Your repo: `https://github.com/azmilpk/Hotel--Booking--AI-Agent.git`

---

## 📦 Everyday Push Workflow (Use This Most Often)

```bash
# Step 1: Check what files changed
git status

# Step 2: Stage ALL changed files
git add .

# Step 3: Commit with a descriptive message
git commit -m "feat: Add real Gemini AI integration"

# Step 4: Push to GitHub
git push origin main
```

**That's it! 4 commands.** Below is the detailed reference.

---

## 🔍 Check Status & History

| Command | What It Does |
|---------|-------------|
| `git status` | Shows modified, staged, and untracked files |
| `git log --oneline -10` | Shows last 10 commits in one line each |
| `git diff` | Shows exact line-by-line changes (unstaged) |
| `git diff --staged` | Shows changes that are staged for commit |

---

## ➕ Staging Files (git add)

| Command | What It Does |
|---------|-------------|
| `git add .` | Stage **ALL** changed & new files |
| `git add backend/` | Stage only files inside `backend/` folder |
| `git add src/ai/agentEngine.ts` | Stage one specific file |
| `git add *.py` | Stage all Python files |
| `git reset HEAD filename` | **Unstage** a file (undo `git add`) |

---

## 💾 Committing (git commit)

```bash
# Standard commit
git commit -m "your message here"

# Commit with longer description
git commit -m "feat: Add hotel search" -m "Implemented search by destination, price, and facilities"
```

### Good Commit Message Prefixes:
| Prefix | When to Use | Example |
|--------|------------|---------|
| `feat:` | New feature | `feat: Add Gemini function calling` |
| `fix:` | Bug fix | `fix: Fix CORS error on /api/chat` |
| `docs:` | Documentation | `docs: Update README with setup guide` |
| `style:` | UI/CSS changes | `style: Update hotel card glassmorphism` |
| `refactor:` | Code restructure | `refactor: Split agent engine into modules` |
| `chore:` | Maintenance | `chore: Update dependencies` |

---

## 🚀 Pushing to GitHub (git push)

```bash
# Push to main branch
git push origin main

# First time push (sets upstream tracking)
git push -u origin main

# Force push (⚠️ DANGEROUS — overwrites remote history)
git push --force origin main
```

---

## 🌿 Branches (For Future Use)

```bash
# Create and switch to a new branch
git checkout -b feature/gemini-integration

# Switch back to main
git checkout main

# Push a branch to GitHub
git push origin feature/gemini-integration

# Merge branch into main
git checkout main
git merge feature/gemini-integration

# Delete a branch after merging
git branch -d feature/gemini-integration
```

---

## ⏪ Undo Mistakes

| Situation | Command |
|-----------|---------|
| Undo last commit (keep changes) | `git reset --soft HEAD~1` |
| Undo last commit (discard changes) | `git reset --hard HEAD~1` |
| Discard all local changes | `git checkout -- .` |
| Undo a specific file change | `git checkout -- src/App.tsx` |
| Remove a file from staging | `git reset HEAD filename` |

---

## 🛡️ .gitignore (Files to Never Push)

Your `.gitignore` should include:
```
node_modules/
dist/
.env
backend/.env
__pycache__/
*.pyc
.venv/
```

> ⚠️ **NEVER push `.env` files** — they contain your API keys!

---

## 🔄 Quick Reference: Full Workflow Example

```bash
# You just finished adding Gemini AI to the backend

# 1. See what changed
git status

# 2. Stage everything
git add .

# 3. Commit
git commit -m "feat: Replace fake AI with real Gemini LLM function calling"

# 4. Push
git push origin main

# ✅ Done! Check https://github.com/azmilpk/Hotel--Booking--AI-Agent
```

---

## 🆘 Common Errors & Fixes

### "Everything up-to-date"
You forgot to `git add` and `git commit` before pushing:
```bash
git add .
git commit -m "your message"
git push origin main
```

### "fatal: not a git repository"
You're in the wrong folder. Navigate to project root:
```bash
cd "d:\AI projects\roam-ai"
```

### "error: failed to push some refs"
Remote has changes you don't have locally:
```bash
git pull origin main --rebase
git push origin main
```

### "Permission denied (publickey)"
Your SSH key isn't set up. Use HTTPS instead:
```bash
git remote set-url origin https://github.com/azmilpk/Hotel--Booking--AI-Agent.git
```
