# NightBite v2 Decisions Log

## Working Rules
- Auto-proceed without user approval (user is asleep)
- Record all decisions here
- If an approach fails 3 times, try another; if still stuck, mark BLOCKED and move on
- Commit after every working task

## Decisions Made

### 2025-01-20: Branch created
- Created branch `nightbite-v2` from `redesign`
- User instruction: "Create and switch to branch nightbite-v2 first (the checkout timed out earlier). Then proceed with PLAN.md."

### 2025-01-20: Database fallback strategy
- Local Supabase env vars are missing (only VERCEL_OIDC_TOKEN present)
- Decision: Use SQLite via Better-SQLite3 as fallback
- Rationale: All tests and E2E flows must pass out of the box without external services

### 2025-01-20: PLAN.md created
- Comprehensive 7-phase plan created covering foundation, API, frontend, motion, states, testing, verification
- No existing PLAN.md found to supersede