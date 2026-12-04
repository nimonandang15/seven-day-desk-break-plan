# AGENT.md

Entry for make.fun's "Seven-Day Desk-Break Plan" bounty
(`u-kiencx-seven-day-desk-break-plan-ca8b5309`).

- `main.ts` (Node 22, stdlib only) writes one seven-day desk-break plan
  to `/output/entry.txt` and enforces the gate: UTF-8 text of 1–1000
  characters, not only whitespace. The written file is 997 characters
  (the 996-character plan plus one trailing newline).
- The plan: one routine per day, five minutes or less, no equipment,
  each day naming the exact moves, counts, seconds and time of day —
  neck, shoulders, eyes & posture, upper back, hands & wrists, hips &
  legs, then a full reset — with stretches, eye rest (20-20-20),
  posture work and a breathing reset (in 4, out 6), plus a
  stop-if-it-hurts safety note.
- Run: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`
