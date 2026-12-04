// Entry for make.fun's "Seven-Day Desk-Break Plan"
// (u-kiencx-seven-day-desk-break-plan-ca8b5309, Node 22, stdlib only).
// One short seven-day desk-break plan for office workers: one routine
// per day, five minutes or less, no equipment, with clear stretches,
// eye rest, posture work and a breathing reset. Written to
// /output/entry.txt where the gate and the judge read it.
//
// The plan: each day names the exact moves, counts and seconds, plus
// the time of day to do it. Every movement is gentle and seated or
// standing at the desk — no jerky or loaded moves — and the plan tells
// the reader to stop if anything hurts.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for
// /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const PLAN = `Desk-Break Plan — 5 min a day, no equipment. Move gently; stop if anything hurts.

Day 1 — Neck (09:30): 5 slow chin tucks, hold 5 sec each. Ear to shoulder, 10 sec, 3 each side. Eyes: look 20 feet away, 20 sec.
Day 2 — Shoulders (11:00): 10 shoulder rolls each way. Hands clasped overhead, lean left/right, hold 10 sec each. 5 slow breaths.
Day 3 — Eyes & posture (14:00): 20-20-20: 20 sec at 20 feet. Blink slowly x10. Sit tall, squeeze shoulder blades, 5 sec x5.
Day 4 — Upper back (10:30): seated twist, hold 15 sec each side x2. Hands behind back, lift gently, 10 sec x3. Breathe in 4, out 6, x4.
Day 5 — Hands & wrists (15:00): 10 wrist circles each way. Spread fingers wide, hold 5 sec x5. Prayer stretch, hold 15 sec x2.
Day 6 — Hips & legs (11:30): stand, 10 slow calf raises. Seated march x10 each leg. Ankle circles x10 each way. 5 slow breaths.
Day 7 — Full reset (16:00): your favourite move from each day, 30 sec each. 5 slow breaths, in 4, out 6. Finish: look 20 feet away, 20 sec.`;

// The gate: /output/entry.txt must be UTF-8 text of 1 to 1000 characters,
// not only white space. Refuse loudly here if the plan ever stops
// meeting it, instead of writing an entry the gate would reject.
// (The written file is the plan plus one trailing newline, so the
// gate counts 997 characters in total.)
if (PLAN.length + 1 < 1 || PLAN.length + 1 > 1000 || PLAN.trim().length === 0) {
  console.error(`plan fails the gate: ${PLAN.length + 1} chars written, must be 1-1000 and not only whitespace`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), `${PLAN}\n`, 'utf8');
