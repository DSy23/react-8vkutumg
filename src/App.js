import React, { useState, useEffect, useCallback } from "react";

// ─── FULL DAY DATA ───────────────────────────────────────────────────────────
const buildDays = () => {
  const days = [];

  const addDay = (date, dayLabel, phase, tasks, target, bufferNote, sunday = false) => {
    days.push({ id: `day_${days.length}`, date, dayLabel, phase, tasks, target, bufferNote, sunday });
  };

  // ── PHASE 1: Apr 25 – May 10 | Finance + Quant + Reasoning + GA ──
  addDay("Apr 25","Day 1","Phase 1A",[
    {id:"f1",cat:"Finance",label:"TVM + Bonds Pt1 — EduTap recorded lecture @ 1.5x",hrs:2},
    {id:"f1r",cat:"Finance",label:"TVM + Bonds revision — mind map key formulas",hrs:0.5},
    {id:"q1a",cat:"Quant",label:"Set 1: Basic Calculation — lecture @ 1.5x",hrs:1},
    {id:"q1b",cat:"Quant",label:"Set 1: Number Series — lecture @ 1.5x",hrs:1},
    {id:"q1c",cat:"Quant",label:"Set 1: PYQ drill — Basic Calc + Number Series",hrs:2},
    {id:"r1a",cat:"Reasoning",label:"Set 1: Direction & Distance — concept lecture",hrs:1},
    {id:"r1b",cat:"Reasoning",label:"Set 1: Direction PYQs basic (15 Qs timed)",hrs:1},
    {id:"g1",cat:"GA",label:"March CurrentTap Part 1 — CA + Finance MCQs (watch + attempt)",hrs:3},
  ],"Finance: TVM+Bonds done | Quant: Basic Calc+Number Series started | Reasoning: Direction started | GA: March CT Part 1 done","If Finance lecture > 2h at 1.5x, skip TVM revision today and add tomorrow morning");

  addDay("Apr 26","Day 2","Phase 1A",[
    {id:"f2",cat:"Finance",label:"Bonds Pt2 + Derivatives Pt1 — lecture @ 1.5x",hrs:2},
    {id:"f2r",cat:"Finance",label:"Bonds + Derivatives Pt1 revision",hrs:0.5},
    {id:"q2a",cat:"Quant",label:"Set 1: Quadratic Equations — lecture @ 1.5x",hrs:1.5},
    {id:"q2b",cat:"Quant",label:"Set 1: Quadratic PYQs (20 Qs timed)",hrs:1.5},
    {id:"r2a",cat:"Reasoning",label:"Set 1: Direction hard PYQs (coded directions, 8-dir compass)",hrs:1},
    {id:"r2b",cat:"Reasoning",label:"Set 1: Blood Relations — concept + basic PYQs",hrs:1},
    {id:"g2",cat:"GA",label:"March CurrentTap Part 2 — CA + ESI MCQs",hrs:3},
  ],"Finance: Derivatives Pt1 done | Quant: Quadratic done | Reasoning: Blood Relations started | GA: March CT Part 2 done","Sunday — reduce to 9h. Cut Quant PYQs to 1h if tired", true);

  addDay("Apr 27","Day 3","Phase 1A",[
    {id:"f3",cat:"Finance",label:"Derivatives Pt2 + Equity Market — lecture @ 1.5x",hrs:2},
    {id:"f3r",cat:"Finance",label:"Derivatives Pt2 + Equity revision",hrs:0.5},
    {id:"q3a",cat:"Quant",label:"Set 1 full revision — all 3 topics",hrs:0.5},
    {id:"q3b",cat:"Quant",label:"Set 1 EduTap chapter quiz attempt",hrs:0.5},
    {id:"q3c",cat:"Quant",label:"Set 2: Percentage — lecture @ 1.5x + PYQs",hrs:2},
    {id:"r3a",cat:"Reasoning",label:"Set 1: Blood Relations medium PYQs (coded)",hrs:1},
    {id:"r3b",cat:"Reasoning",label:"Set 1: Blood Relations hard PYQs (generation-based)",hrs:1},
    {id:"g3",cat:"GA",label:"March CurrentTap Part 3 — complete MCQ sessions",hrs:3},
  ],"Finance: Equity Market done | Quant: Set 2 Percentage started | Set 1 CLOSED | Reasoning: Blood Relations done | GA: March CT Part 3 done","If Quant Set 1 quiz < 70%, spend extra 30 min on weak Qs before Set 2");

  addDay("Apr 28","Day 4","Phase 1A",[
    {id:"f4",cat:"Finance",label:"Debt Market + Forex Pt1 — lecture @ 1.5x",hrs:2},
    {id:"f4r",cat:"Finance",label:"Debt + Forex Pt1 revision",hrs:0.5},
    {id:"q4a",cat:"Quant",label:"0.5h Set 1 drill (rolling revision) — 10 mixed Qs",hrs:0.5},
    {id:"q4b",cat:"Quant",label:"Set 2: Ratio & Proportion — lecture @ 1.5x",hrs:1.5},
    {id:"q4c",cat:"Quant",label:"Set 2: Ratio PYQs (20 Qs timed)",hrs:1.5},
    {id:"r4a",cat:"Reasoning",label:"Set 1: Full revision + 20Q mixed timed drill. SET 1 DONE ✓",hrs:1},
    {id:"r4b",cat:"Reasoning",label:"Set 2: Seating Arrangement Linear — concept + basic",hrs:1},
    {id:"g4",cat:"GA",label:"March CurrentTap Part 4 — complete all March CT (10h done)",hrs:3},
  ],"Finance: Forex Pt1 done | Quant: Ratio started + Set 1 drill | Reasoning: SET 1 DONE ✓ SA Linear started | GA: March CT COMPLETE (10h)","If CT Part 4 not fully done, continue tomorrow — RBITap can shift 1 day");

  addDay("Apr 29","Day 5","Phase 1A",[
    {id:"f5",cat:"Finance",label:"Forex Pt2 + Alt Sources of Finance — lecture @ 1.5x",hrs:2},
    {id:"f5r",cat:"Finance",label:"Forex Pt2 + Alt Sources revision",hrs:0.5},
    {id:"q5a",cat:"Quant",label:"0.5h Set 1 drill",hrs:0.5},
    {id:"q5b",cat:"Quant",label:"Set 2: Partnership + Ages — lecture @ 1.5x",hrs:1.5},
    {id:"q5c",cat:"Quant",label:"Set 2: Partnership + Ages PYQs",hrs:1.5},
    {id:"r5a",cat:"Reasoning",label:"Set 2: SA Linear — medium PYQs (2-row linear)",hrs:1},
    {id:"r5b",cat:"Reasoning",label:"Set 2: SA Circular — concept + basic PYQs",hrs:1},
    {id:"g5",cat:"GA",label:"March RBITap — Infographics (30 min) + video (1.5h) + MCQs (1h)",hrs:3},
  ],"Finance: Alt Sources done | Quant: Partnership+Ages done | Reasoning: SA Circular started | GA: March RBITap DONE","");

  addDay("Apr 30","Day 6","Phase 1A",[
    {id:"f6",cat:"Finance",label:"Banking System Pt1 + Pt2 + RBI Functions — lecture @ 1.5x",hrs:2},
    {id:"f6r",cat:"Finance",label:"Banking System revision — RBI functions key points",hrs:0.5},
    {id:"q6a",cat:"Quant",label:"0.5h Sets 1–2 rolling drill",hrs:0.5},
    {id:"q6b",cat:"Quant",label:"Set 2: Revision — Percentage+Ratio+Partnership+Ages combined",hrs:1},
    {id:"q6c",cat:"Quant",label:"Set 2: EduTap chapter quiz + PYQ mixed set",hrs:2},
    {id:"r6a",cat:"Reasoning",label:"Set 2: SA Circular — medium + hard PYQs (inward/outward)",hrs:1},
    {id:"r6b",cat:"Reasoning",label:"Set 2: Complex SA (mixed floor+position) PYQs",hrs:1},
    {id:"g6",cat:"GA",label:"March ReportsTap — Infographics (1h) + video (1.5h) + MCQs (0.5h)",hrs:3},
  ],"Finance: Banking System done | Quant: Set 2 revision + quiz done | Reasoning: SA complex done | GA: March ReportsTap DONE","");

  addDay("May 1","Day 7","Phase 1A",[
    {id:"f7",cat:"Finance",label:"Financial Institutions + Financial Inclusion — lecture @ 1.5x",hrs:2},
    {id:"f7r",cat:"Finance",label:"Financial Institutions + Inclusion revision",hrs:0.5},
    {id:"q7a",cat:"Quant",label:"0.5h rolling drill Sets 1–2",hrs:0.5},
    {id:"q7b",cat:"Quant",label:"Set 2 quiz score review + weak Qs redo",hrs:0.5},
    {id:"q7c",cat:"Quant",label:"Set 3: Profit & Loss — lecture @ 1.5x",hrs:1.5},
    {id:"q7d",cat:"Quant",label:"Set 3: Profit & Loss PYQs",hrs:1.5},
    {id:"r7a",cat:"Reasoning",label:"Set 2: Full revision 20Q timed drill. SET 2 DONE ✓",hrs:1},
    {id:"r7b",cat:"Reasoning",label:"Set 3: Floor Puzzles — concept + basic PYQs",hrs:1},
    {id:"g7",cat:"GA",label:"March SchemeTap — Infographics (1h) + video (1.5h) + MCQs (0.5h)",hrs:3},
  ],"Finance: Fin Institutions+Inclusion done | Quant: Set 3 P&L started | Reasoning: SET 2 DONE ✓ | GA: March SchemeTap DONE","");

  addDay("May 2","Day 8","Phase 1A",[
    {id:"f8",cat:"Finance",label:"Inflation + Global Financial Markets — lecture @ 1.5x",hrs:2},
    {id:"f8r",cat:"Finance",label:"Inflation + Global Markets revision",hrs:0.5},
    {id:"q8a",cat:"Quant",label:"0.5h rolling drill",hrs:0.5},
    {id:"q8b",cat:"Quant",label:"Set 3: SI/CI — lecture @ 1.5x",hrs:1.5},
    {id:"q8c",cat:"Quant",label:"Set 3: SI/CI PYQs (20 Qs timed)",hrs:1.5},
    {id:"r8a",cat:"Reasoning",label:"Set 3: Floor Puzzles hard PYQs (multi-variable)",hrs:1},
    {id:"r8b",cat:"Reasoning",label:"Set 3: Box Puzzles — concept + PYQs",hrs:1},
    {id:"g8",cat:"GA",label:"March GA FULL REVISION — all 4 sources, reattempt 30 weak MCQs, finalize cheat sheet",hrs:3},
  ],"Finance: Inflation+Global Markets done | Quant: SI/CI done | Reasoning: Box Puzzles started | GA: MARCH COMPLETE ✓","March revision day. Consolidate cheat sheet before moving to April tomorrow");

  addDay("May 3","Day 9","Phase 1A",[
    {id:"f9",cat:"Finance",label:"PPP + NBFCs + Corporate Governance Banking — lecture @ 1.5x",hrs:2},
    {id:"f9r",cat:"Finance",label:"PPP + NBFCs + Corp Gov revision",hrs:0.5},
    {id:"q9a",cat:"Quant",label:"0.5h rolling drill",hrs:0.5},
    {id:"q9b",cat:"Quant",label:"Set 3: Time & Work — lecture @ 1.5x",hrs:1.5},
    {id:"q9c",cat:"Quant",label:"Set 3: Time & Work PYQs",hrs:1.5},
    {id:"r9a",cat:"Reasoning",label:"Set 3: Day/Month/Year Puzzles — concept + PYQs",hrs:1},
    {id:"r9b",cat:"Reasoning",label:"Set 3: Mixed puzzle drill (Floor+Box+Date) timed 15Qs",hrs:1},
    {id:"g9",cat:"GA",label:"April CurrentTap Part 1 — CA + Finance MCQs",hrs:3},
  ],"Finance: PPP+NBFCs+Corp Gov done | Quant: Time & Work done | Reasoning: SET 3 DONE ✓ | GA: April CT Part 1 done","Sunday — lighter if needed. Cut to 9h by reducing Quant PYQs by 1h", true);

  addDay("May 4","Day 10","Phase 1A",[
    {id:"f10",cat:"Finance",label:"Financial Risk Management + IT in Banking + Digital Payments — lecture @ 1.5x",hrs:2},
    {id:"f10r",cat:"Finance",label:"Risk + IT + DigPay revision",hrs:0.5},
    {id:"q10a",cat:"Quant",label:"0.5h rolling drill",hrs:0.5},
    {id:"q10b",cat:"Quant",label:"Set 3: Revision — P&L+SI/CI+TW combined + EduTap quiz",hrs:2},
    {id:"q10c",cat:"Quant",label:"Set 4: Speed & Distance — lecture @ 1.5x",hrs:1.5},
    {id:"r10a",cat:"Reasoning",label:"Set 4: Syllogism — all cases + possibility Qs concept",hrs:1},
    {id:"r10b",cat:"Reasoning",label:"Set 4: Syllogism PYQs (basic + medium, 20 Qs)",hrs:1},
    {id:"g10",cat:"GA",label:"April CurrentTap Part 2 — CA + ESI MCQs",hrs:3},
  ],"Finance: Risk+IT+DigPay done | Quant: Set 3 CLOSED + S&D started | Reasoning: Syllogism done | GA: April CT Part 2 done","");

  addDay("May 5","Day 11","Phase 1A",[
    {id:"f11",cat:"Finance",label:"Accounting Basics + Financial Statements + Income Statement — lecture @ 1.5x",hrs:2},
    {id:"f11r",cat:"Finance",label:"Accounting + Financial Statements revision",hrs:0.5},
    {id:"q11a",cat:"Quant",label:"0.5h rolling drill",hrs:0.5},
    {id:"q11b",cat:"Quant",label:"Set 4: Speed & Distance PYQs (20 Qs timed)",hrs:1.5},
    {id:"q11c",cat:"Quant",label:"Set 4: Trains & Boats — lecture @ 1.5x + basic PYQs",hrs:2},
    {id:"r11a",cat:"Reasoning",label:"Set 4: Syllogism hard + possibility type PYQs",hrs:1},
    {id:"r11b",cat:"Reasoning",label:"Set 4: Input-Output — concept (old + new word pattern)",hrs:1},
    {id:"g11",cat:"GA",label:"April CurrentTap Part 3",hrs:3},
  ],"Finance: Accounting DONE — all 11 Finance topics done! | Quant: Trains+Boats started | Reasoning: I-O started | GA: April CT Part 3 done","FINANCE ALL TOPICS DONE. 2 revision days + mock remain before Finance COMPLETE");

  addDay("May 6","Day 12","Phase 1A",[
    {id:"f12",cat:"Finance",label:"Finance REVISION 1 — TVM + Bonds + Derivatives + Equity + Debt + Forex",hrs:2},
    {id:"f12r",cat:"Finance",label:"Finance Rev 1 — weak chapter re-notes",hrs:0.5},
    {id:"q12a",cat:"Quant",label:"0.5h rolling drill",hrs:0.5},
    {id:"q12b",cat:"Quant",label:"Set 4: Trains & Boats PYQs + Pipes & Cisterns lecture",hrs:1.5},
    {id:"q12c",cat:"Quant",label:"Set 4: Trains+Boats+Pipes combined PYQs",hrs:1.5},
    {id:"r12a",cat:"Reasoning",label:"Set 4: Input-Output — new word-rearrangement pattern PYQs",hrs:1},
    {id:"r12b",cat:"Reasoning",label:"Set 4: Coding-Decoding — concept + basic PYQs",hrs:1},
    {id:"g12",cat:"GA",label:"April CurrentTap Part 4 — complete all April CT (10h done)",hrs:3},
  ],"Finance Rev 1 done | Quant: Set 4 Trains+Pipes done | Reasoning: Coding started | GA: April CT COMPLETE (10h) ✓","");

  addDay("May 7","Day 13","Phase 1A",[
    {id:"f13",cat:"Finance",label:"Finance REVISION 2 — Banking+Institutions+Inclusion+Inflation+PPP+NBFCs+Risk+IT+Accounting",hrs:2},
    {id:"f13r",cat:"Finance",label:"Finance Rev 2 — integrated summary note finalize",hrs:0.5},
    {id:"q13a",cat:"Quant",label:"0.5h rolling drill",hrs:0.5},
    {id:"q13b",cat:"Quant",label:"Set 4: Revision + EduTap quiz + start Set 5 DI: Bar + Line lecture",hrs:3},
    {id:"r13a",cat:"Reasoning",label:"Set 4: Coding-Decoding — medium + hard PYQs",hrs:1},
    {id:"r13b",cat:"Reasoning",label:"Set 4: Mixed timed drill (Syllogism+I-O+Coding) 20Qs. SET 4 DONE ✓",hrs:1},
    {id:"g13",cat:"GA",label:"April RBITap — Infographics + video + MCQs",hrs:3},
  ],"Finance Rev 2 done | Quant: Set 4 CLOSED + DI started | Reasoning: SET 4 DONE ✓ | GA: April RBITap DONE","");

  addDay("May 8","Day 14","Phase 1A",[
    {id:"f14",cat:"Finance",label:"Finance SECTIONAL MOCK — full EduTap Finance test (timed)",hrs:2},
    {id:"f14r",cat:"Finance",label:"Finance mock analysis — mark weak chapters",hrs:0.5},
    {id:"q14a",cat:"Quant",label:"0.5h rolling drill",hrs:0.5},
    {id:"q14b",cat:"Quant",label:"Set 5: DI Bar + Line — PYQs (20 Qs timed)",hrs:1.5},
    {id:"q14c",cat:"Quant",label:"Set 5: DI Pie + Table — lecture + PYQs",hrs:2},
    {id:"r14a",cat:"Reasoning",label:"Set 5: Critical Reasoning — Assumption, Inference, Conclusion concept",hrs:1},
    {id:"r14b",cat:"Reasoning",label:"Set 5: Critical Reasoning — basic + medium PYQs",hrs:1},
    {id:"g14",cat:"GA",label:"April ReportsTap — Infographics + video + MCQs. Build April rank cheat sheet",hrs:3},
  ],"FINANCE SECTIONAL MOCK DONE | Score target ≥65% | DI Bar+Line+Pie+Table done | CR started | GA: April ReportsTap DONE","Mock score < 65% → add 1 more Finance revision day on May 9 and push buffer 1 day");

  addDay("May 9","Day 15","Phase 1A",[
    {id:"f15",cat:"Finance",label:"Finance: Re-watch ONLY weak chapters from mock analysis",hrs:1.5},
    {id:"f15r",cat:"Finance",label:"Finance: Weak chapter PYQs + chapter quiz retry",hrs:0.5},
    {id:"q15a",cat:"Quant",label:"0.5h rolling drill",hrs:0.5},
    {id:"q15b",cat:"Quant",label:"Set 5: DI Mixed (2-table, table+chart) — lecture + PYQs",hrs:2},
    {id:"q15c",cat:"Quant",label:"Set 5: DI hard PYQs (caselet DI) timed",hrs:1},
    {id:"r15a",cat:"Reasoning",label:"Set 5: Critical Reasoning — Strengthen/Weaken + Course of Action PYQs",hrs:1},
    {id:"r15b",cat:"Reasoning",label:"Set 5: Data Sufficiency — 2-statement + 3-statement concept + PYQs",hrs:1},
    {id:"g15",cat:"GA",label:"April SchemeTap — Infographics + video + MCQs",hrs:3},
  ],"Finance weak chapters fixed | Quant: Mixed DI + Caselet done | Reasoning: DS done | GA: April SchemeTap DONE","");

  addDay("May 10","Day 16","Phase 1A → 1B",[
    {id:"f16",cat:"Finance",label:"FINANCE PHASE 2 COMPLETE ✓ — Final PYQ set (30 Qs timed). Finance slot ends today.",hrs:2},
    {id:"q16a",cat:"Quant",label:"Set 5: DI revision + EduTap DI chapter quiz",hrs:1},
    {id:"q16b",cat:"Quant",label:"Set 5: Mixed DI+Arithmetic combo PYQs (exam-pattern)",hrs:1.5},
    {id:"q16c",cat:"Quant",label:"0.5h rolling drill all topics",hrs:0.5},
    {id:"r16a",cat:"Reasoning",label:"Set 5: Logical Reasoning — Statement-Argument, Cause-Effect concept",hrs:1},
    {id:"r16b",cat:"Reasoning",label:"Set 5: Logical Reasoning PYQs + Assertion-Reason",hrs:1},
    {id:"g16",cat:"GA",label:"April GA FULL REVISION — all 4 sources, 30 weak MCQs, March+April cross-link",hrs:3},
  ],"FINANCE COMPLETE ✓ MILESTONE | Quant: Set 5 closing | Reasoning: Logical Reasoning done | GA: APRIL COMPLETE ✓","FINANCE DONE. From tomorrow: Finance slot → ESI (1h) + Management (1.5h) every day", true);

  // ── PHASE 1B: May 11–May 21 | ESI+Mgmt starts, Reasoning Sets 4-5 continue ──
  addDay("May 11","Day 17","Phase 1B",[
    {id:"e1",cat:"ESI",label:"ESI Ch1: GDP, National Income, Growth measurement — CGB notes",hrs:1},
    {id:"m1",cat:"Management",label:"Mgmt Ch1: Principles — Fayol 14 principles + Taylor Scientific Mgmt + Hawthorne",hrs:1.5},
    {id:"q17a",cat:"Quant",label:"QUANT SECTIONAL MOCK — full 30Q timed + detailed analysis",hrs:2},
    {id:"q17b",cat:"Quant",label:"Mock analysis — categorize errors: concept / careless / time",hrs:1},
    {id:"r17",cat:"Reasoning",label:"Set 5 continuation: Assertion-Reason + mixed 5-set timed drill 25Qs",hrs:2},
    {id:"g17",cat:"GA",label:"Feb CurrentTap Part 1 — CA + Finance (Budget month heavy)",hrs:3},
  ],"ESI Ch1 done | Mgmt Ch1 done | QUANT SECTIONAL MOCK DONE | Reasoning: Set 5 closing | GA: Feb CT Part 1","Quant mock target: 22+/30. Below 18 → add 1 targeted weak-topic day");

  addDay("May 12","Day 18","Phase 1B",[
    {id:"e2",cat:"ESI",label:"ESI Ch2: Poverty + Employment + MGNREGA + Sustainable Dev",hrs:1},
    {id:"m2",cat:"Management",label:"Mgmt Ch2: Planning — Types, MBO steps, Decision-making (Simon's model)",hrs:1.5},
    {id:"q18a",cat:"Quant",label:"Quant weak area drill — top 3 error topics from mock",hrs:2},
    {id:"r18a",cat:"Reasoning",label:"FULL REASONING REVISION — all 5 sets, 50Q mixed timed test",hrs:2},
    {id:"g18",cat:"GA",label:"Feb CurrentTap Part 2 — CA + ESI",hrs:3},
  ],"ESI Ch2 done | Mgmt Ch2 done | Quant weak areas addressed | REASONING COMPLETE ✓ | GA: Feb CT Part 2","REASONING DONE by May 12 — 9 days ahead of May 21 deadline. Use extra days for mock practice");

  addDay("May 13","Day 19","Phase 1B",[
    {id:"e3",cat:"ESI",label:"ESI Ch3: Monetary Policy — Repo, CRR, SLR, OMO, LAF, MSF",hrs:1},
    {id:"m3",cat:"Management",label:"Mgmt Ch3: Organizing — Span of control, Delegation, Centralization",hrs:1.5},
    {id:"q19",cat:"Quant",label:"Quant PYQ practice — exam-pattern 30Q mixed timed set",hrs:2},
    {id:"r19",cat:"Reasoning",label:"Reasoning PYQ maintenance — 30Q mixed timed (post-completion)",hrs:2},
    {id:"g19",cat:"GA",label:"Feb CurrentTap Part 3",hrs:3},
  ],"ESI Ch3 done | Mgmt Ch3 done | Quant PYQ set done | Reasoning maintenance | GA: Feb CT Part 3","");

  addDay("May 14","Day 20","Phase 1B",[
    {id:"e4",cat:"ESI",label:"ESI Ch4: Fiscal Policy — Budget types, Deficits, FRBM, Subsidies",hrs:1},
    {id:"m4",cat:"Management",label:"Mgmt Ch4: Staffing + HRM — Recruitment, Selection, Training, PA",hrs:1.5},
    {id:"q20",cat:"Quant",label:"Quant: DI intensive — 5 DI sets timed (focus on caselet)",hrs:2},
    {id:"r20",cat:"Reasoning",label:"Reasoning: Puzzle + SA intensive — 3 full puzzle sets timed",hrs:2},
    {id:"g20",cat:"GA",label:"Feb CurrentTap Part 4 — FEBRUARY CT COMPLETE (10h) ✓",hrs:3},
  ],"ESI Ch4 done | Mgmt Ch4 done | DI intensive done | Reasoning: Puzzles drilled | GA: Feb CT COMPLETE ✓","");

  addDay("May 15","Day 21","Phase 1B",[
    {id:"e5",cat:"ESI",label:"ESI Ch5: Agriculture + Industrial Policy post-1991 + LPG reforms",hrs:1},
    {id:"m5",cat:"Management",label:"Mgmt Ch5: Directing + Leadership — Blake-Mouton, Situational, Transformational",hrs:1.5},
    {id:"q21",cat:"Quant",label:"Quant: Arithmetic PYQ drill — all topics mixed 30Q",hrs:2},
    {id:"r21",cat:"Reasoning",label:"Reasoning: Critical Reasoning intensive + Data Sufficiency drill",hrs:2},
    {id:"g21",cat:"GA",label:"Feb RBITap — Budget impact on RBI + Feb MPC + banking updates",hrs:3},
  ],"ESI Ch5 done | Mgmt Ch5 done | Quant Arithmetic done | Reasoning CR+DS drilled | GA: Feb RBITap DONE","");

  addDay("May 16","Day 22","Phase 1B",[
    {id:"e6",cat:"ESI",label:"ESI Ch6: Services Sector + Digital Economy + FinTech + Digital Payments",hrs:1},
    {id:"m6",cat:"Management",label:"Mgmt Ch6: Motivation — Maslow, Herzberg, McGregor X/Y, McClelland, Vroom",hrs:1.5},
    {id:"q22",cat:"Quant",label:"Quant: Full 30Q sectional mock (fresh EduTap mock) + analysis",hrs:2},
    {id:"r22",cat:"Reasoning",label:"Reasoning: Seating Arrangement mega drill — 4 complex SA sets",hrs:2},
    {id:"g22",cat:"GA",label:"Feb ReportsTap — Economic Survey key data + all Feb reports/indices",hrs:3},
  ],"ESI Ch6 done | Mgmt Ch6 done | Quant Mock 2 done | Reasoning SA drilled | GA: Feb ReportsTap DONE","");

  addDay("May 17","Day 23","Phase 1B",[
    {id:"e7",cat:"ESI",label:"ESI Ch7: Globalization — BoP, WTO, IMF, World Bank, Export-Import policy",hrs:1},
    {id:"m7",cat:"Management",label:"Mgmt Ch7: Controlling + MIS — Balanced Scorecard, Benchmarking, Audit",hrs:1.5},
    {id:"q23",cat:"Quant",label:"Quant: Weak area from Mock 2 targeted drill",hrs:2},
    {id:"r23",cat:"Reasoning",label:"Reasoning: Input-Output + Syllogism intensive — 30 Qs timed",hrs:2},
    {id:"g23",cat:"GA",label:"Feb SchemeTap — Budget schemes + new announcements (scheme-heavy month)",hrs:3},
  ],"ESI Ch7 done | Mgmt Ch7 done | Quant weak areas fixed | Reasoning I-O+Syl drilled | GA: Feb SchemeTap DONE","", true);

  addDay("May 18","Day 24","Phase 1B",[
    {id:"e8",cat:"ESI",label:"ESI Ch8: Social Structure — Demographics, Urbanization, Migration, Gender",hrs:1},
    {id:"m8",cat:"Management",label:"Mgmt Ch8: Org Behaviour — Perception, Attitude, Personality (Big Five, Johari)",hrs:1.5},
    {id:"q24",cat:"Quant",label:"Quant: DI + Arithmetic integrated 30Q PYQ set",hrs:2},
    {id:"r24",cat:"Reasoning",label:"Reasoning: Full 60Q timed mock (Reasoning sectional) + analysis",hrs:2},
    {id:"g24",cat:"GA",label:"FEBRUARY GA FULL REVISION — all 4 sources, cross-link with March/April, Budget integrated notes",hrs:3},
  ],"ESI Ch8 done | Mgmt Ch8 done | Quant DI+Arith integrated | REASONING SECTIONAL MOCK done | GA: FEB COMPLETE ✓","Feb revision + cross-link March/April. Budget + Economic Survey integrated notes must be done today");

  addDay("May 19","Day 25","Phase 1B",[
    {id:"e9",cat:"ESI",label:"ESI Ch9: Health + Education — key indices, NHP, NEP, HDI, ASER",hrs:1},
    {id:"m9",cat:"Management",label:"Mgmt Ch9: Group Dynamics + Conflict — Tuckman stages, Thomas-Kilmann model",hrs:1.5},
    {id:"q25",cat:"Quant",label:"Quant: 30Q mixed timed set + error review",hrs:2},
    {id:"r25",cat:"Reasoning",label:"Reasoning: Puzzle intensive — Floor+Box+Date mixed 20Qs timed",hrs:2},
    {id:"g25",cat:"GA",label:"Jan CurrentTap Part 1 — CA + Finance",hrs:3},
  ],"ESI Ch9 done | Mgmt Ch9 done | Quant set done | Reasoning Puzzles drilled | GA: Jan CT Part 1","");

  addDay("May 20","Day 26","Phase 1B",[
    {id:"e10",cat:"ESI",label:"ESI Ch10: Environment + Sustainable Dev + Climate + Green Economy",hrs:1},
    {id:"m10",cat:"Management",label:"Mgmt Ch10: Communication — Types, Channels, Barriers, Grapevine",hrs:1.5},
    {id:"q26",cat:"Quant",label:"Quant: Arithmetic weak spots final pass + 20Q timed",hrs:2},
    {id:"r26",cat:"Reasoning",label:"Reasoning: Blood Relations + Direction — 20Q timed (weakest topic refresh)",hrs:2},
    {id:"g26",cat:"GA",label:"Jan CurrentTap Part 2 — CA + ESI",hrs:3},
  ],"ESI Ch10 done | Mgmt Ch10 done | Quant Arithmetic clean | Reasoning weak topics refreshed | GA: Jan CT Part 2","");

  addDay("May 21","Day 27","Phase 1B → 1C",[
    {id:"e11",cat:"ESI",label:"ESI Ch11: Social Movements + Human Development — key frameworks",hrs:1},
    {id:"m11",cat:"Management",label:"Mgmt Ch11: Ethics + CSR + Corporate Governance — stakeholder theory, SEBI norms",hrs:1.5},
    {id:"q27",cat:"Quant",label:"QUANT FINAL — 30Q full mock (fresh) + analysis. QUANT DONE ✓",hrs:2},
    {id:"r27",cat:"Reasoning",label:"REASONING MAINTENANCE — 30Q mixed all topics. Formula sheet finalize.",hrs:2},
    {id:"g27",cat:"GA",label:"Jan CurrentTap Part 3",hrs:3},
  ],"QUANT COMPLETE ✓ DEADLINE MET | Reasoning maintenance done | GA: Jan CT Part 3","QUANT DONE by May 21 as targeted. From May 22: Quant = only 30Q daily PYQ drill (1.5h)");

  // ── PHASE 1C: May 22 – Jun 1 | Mock blitz + Jan GA + Mgmt/ESI completion ──
  addDay("May 22","Day 28","Phase 1C",[
    {id:"e12",cat:"ESI",label:"ESI Ch12: Money Market + Capital Market overlap with Finance revision",hrs:1},
    {id:"m12",cat:"Management",label:"Mgmt Ch12: IT in Management + ERP + Knowledge Management",hrs:1.5},
    {id:"q28",cat:"Quant",label:"Quant: 30Q daily maintenance drill",hrs:1.5},
    {id:"r28",cat:"Reasoning",label:"Reasoning: 30Q daily maintenance drill",hrs:1.5},
    {id:"g28",cat:"GA",label:"Jan CurrentTap Part 4 — JANUARY CT COMPLETE (10h) ✓",hrs:3},
    {id:"rv28",cat:"Revision",label:"Jan+Feb+Mar+Apr integrated notes review (30 min quick scan)",hrs:0.5},
  ],"ESI Ch12 done | Mgmt Ch12 done | Quant+Reasoning maintenance | GA: Jan CT COMPLETE ✓","");

  addDay("May 23","Day 29","Phase 1C",[
    {id:"e13",cat:"ESI",label:"ESI Ch13: Public Finance — Tax structure, GST, Direct/Indirect taxes",hrs:1},
    {id:"m13",cat:"Management",label:"Mgmt Ch13: Change Management + Innovation — Lewin's model, Blue Ocean",hrs:1.5},
    {id:"q29",cat:"Quant",label:"Quant: 30Q maintenance",hrs:1.5},
    {id:"r29",cat:"Reasoning",label:"Reasoning: 30Q maintenance",hrs:1.5},
    {id:"g29",cat:"GA",label:"Jan RBITap — Jan MPC, RBI publications, banking regulation Jan changes",hrs:3},
    {id:"rv29",cat:"Revision",label:"Mgmt Ch1–6 quick revision pass (30 min)",hrs:0.5},
  ],"ESI Ch13 done | Mgmt Ch13 done | Maintenance done | GA: Jan RBITap DONE","");

  addDay("May 24","Day 30","Phase 1C",[
    {id:"e14",cat:"ESI",label:"ESI Ch14: Inclusive Growth + Regional Disparities + Planning in India",hrs:1},
    {id:"m14",cat:"Management",label:"Mgmt Ch14: Strategic Management — SWOT, Porter's 5 forces, BCG, Blue Ocean",hrs:1.5},
    {id:"q30",cat:"Quant",label:"Quant: 30Q maintenance",hrs:1.5},
    {id:"r30",cat:"Reasoning",label:"Reasoning: 30Q maintenance",hrs:1.5},
    {id:"g30",cat:"GA",label:"Jan ReportsTap — Davos WEF, year-start global reports, India rankings Jan",hrs:3},
    {id:"rv30",cat:"Revision",label:"Mgmt Ch7–11 quick revision pass (30 min)",hrs:0.5},
  ],"ESI Ch14 done | Mgmt Ch14 done | Maintenance done | GA: Jan ReportsTap DONE","", true);

  addDay("May 25","Day 31","Phase 1C",[
    {id:"m15",cat:"Management",label:"MANAGEMENT COMPLETE ✓ — EduTap Management sectional mock (full timed test)",hrs:1.5},
    {id:"m15a",cat:"Management",label:"Management mock analysis — all theories reviewed",hrs:0.5},
    {id:"e15",cat:"ESI",label:"ESI: Revision chapters 1–7 (quick pass)",hrs:1},
    {id:"q31",cat:"Quant",label:"Quant: 30Q maintenance",hrs:1.5},
    {id:"r31",cat:"Reasoning",label:"Reasoning: 30Q maintenance",hrs:1.5},
    {id:"g31",cat:"GA",label:"Jan SchemeTap — pre-Budget announcements, Jan schemes",hrs:3},
  ],"MANAGEMENT COMPLETE ✓ MILESTONE | ESI Rev 1–7 done | Maintenance done | GA: Jan SchemeTap DONE","Management mock target: 70%+. If below, mark weak chapters for Jun 6–10 revision");

  addDay("May 26","Day 32","Phase 1C",[
    {id:"e16",cat:"ESI",label:"ESI: Revision chapters 8–14 (quick pass)",hrs:1},
    {id:"q32",cat:"Quant",label:"Quant: 30Q maintenance",hrs:1.5},
    {id:"r32",cat:"Reasoning",label:"Reasoning: 30Q maintenance",hrs:1.5},
    {id:"g32",cat:"GA",label:"JANUARY GA FULL REVISION — all 4 sources, Jan–Apr cross-link, 30 weak MCQs",hrs:3},
    {id:"rv32",cat:"Revision",label:"Jan–Apr integrated cheat sheet finalize — reports, schemes, RBI circulars",hrs:2},
  ],"ESI Ch8–14 revision done | Maintenance done | GA: JANUARY COMPLETE ✓ | Jan–Apr cheat sheet DONE","Jan revision day. Cross-link all 4 months. Cheat sheet must be ready by EOD");

  addDay("May 27","Day 33","Phase 1C",[
    {id:"e17",cat:"ESI",label:"ESI: EduTap ESI sectional mock (partial — whatever chapters done)",hrs:1.5},
    {id:"e17a",cat:"ESI",label:"ESI mock analysis + weak chapter notes",hrs:0.5},
    {id:"q33",cat:"Quant",label:"Quant: 30Q maintenance",hrs:1.5},
    {id:"r33",cat:"Reasoning",label:"Reasoning: 30Q maintenance",hrs:1.5},
    {id:"g33",cat:"GA",label:"May CurrentTap Part 1 — start May CA (as available/released)",hrs:3},
  ],"ESI sectional mock done | Maintenance done | GA: May CT Part 1","Buffer day — if any Jan month content pending, cover it here before May CA starts");

  addDay("May 28","Day 34","Phase 1C — MOCK DAY",[
    {id:"mk1",cat:"Mock",label:"FULL PHASE 1 MOCK 1 — all 4 sections, 200 marks, 2h timed (EduTap)",hrs:2},
    {id:"mk1a",cat:"Mock",label:"Mock 1 analysis — section-wise error categorization (concept/careless/time)",hrs:2},
    {id:"q34",cat:"Quant",label:"Quant: 30Q maintenance",hrs:1.5},
    {id:"g34",cat:"GA",label:"May CurrentTap Part 2",hrs:2},
  ],"MOCK 1 DONE | Target: 75–80/200 | Analysis complete | GA: May CT Part 2","Mock < 70 → add 1 targeted day before Mock 2. Mock ≥ 80 → proceed normally");

  addDay("May 29","Day 35","Phase 1C",[
    {id:"e18",cat:"ESI",label:"ESI: Address weak areas from today's revision + add missing topics",hrs:1},
    {id:"q35",cat:"Quant",label:"Quant: Fix Mock 1 weak topics — targeted 20Q drill",hrs:2},
    {id:"r35",cat:"Reasoning",label:"Reasoning: Fix Mock 1 weak topics — targeted 20Q drill",hrs:2},
    {id:"g35",cat:"GA",label:"May CurrentTap Part 3",hrs:3},
    {id:"rv35",cat:"Revision",label:"GA: Mock 1 GA errors — review all wrong GA answers",hrs:0.5},
  ],"ESI supplemental done | Quant+Reasoning targeted fix | GA: May CT Part 3","Mock 1 recovery day. Focus only on what went wrong. Don't revisit what was right.");

  addDay("May 30","Day 36","Phase 1C — MOCK DAY",[
    {id:"mk2",cat:"Mock",label:"FULL PHASE 1 MOCK 2 — fresh EduTap mock (2h timed)",hrs:2},
    {id:"mk2a",cat:"Mock",label:"Mock 2 analysis — compare with Mock 1 score",hrs:2},
    {id:"q36",cat:"Quant",label:"Quant: 30Q maintenance",hrs:1.5},
    {id:"g36",cat:"GA",label:"May CurrentTap Part 4 — MAY CT COMPLETE (10h) ✓",hrs:2},
  ],"MOCK 2 DONE | Target: 80–85/200 | Score improving? | GA: May CT COMPLETE ✓","");

  addDay("May 31","Day 37","Phase 1C",[
    {id:"e19",cat:"ESI",label:"ESI: Remaining topics / any pending chapters",hrs:1},
    {id:"q37",cat:"Quant",label:"Quant: 30Q maintenance + formula sheet review",hrs:1.5},
    {id:"r37",cat:"Reasoning",label:"Reasoning: 30Q maintenance + trick sheet review",hrs:1.5},
    {id:"g37",cat:"GA",label:"May RBITap — May MPC meeting outcome + key RBI circulars",hrs:3},
    {id:"rv37",cat:"Revision",label:"Mock 2 weak areas — 1 targeted fix session",hrs:2},
  ],"ESI pending chapters done | Maintenance done | GA: May RBITap DONE | Mock 2 fixes done","", true);

  addDay("Jun 1","Day 38","Phase 1C — KEY MILESTONE",[
    {id:"e20",cat:"ESI",label:"ESI COMPLETE ✓ — Full ESI revision pass + EduTap ESI full sectional mock",hrs:2},
    {id:"m16",cat:"Management",label:"Management: Full integrated revision (all 14 chapters, 30 min each key theory)",hrs:1.5},
    {id:"q38",cat:"Quant",label:"Quant: 30Q maintenance",hrs:1.5},
    {id:"g38",cat:"GA",label:"May ReportsTap + SchemeTap combined (2h each)",hrs:3},
  ],"ESI COMPLETE ✓ MILESTONE | Finance ✓ Management ✓ ESI ✓ ALL PHASE 2 SUBJECTS DONE | GA: May RS+ST done","JUN 1 TARGET MET: Finance 100% + Management 100% + ESI 25–50% target EXCEEDED. Phase 2 prep now ≤2h/day from tomorrow");

  // ── PHASE 2: Jun 2 – Jun 10 | Phase 1 revision + GA May/Jun + Mocks ──
  addDay("Jun 2","Day 39","Phase 2 — Final Push",[
    {id:"mk3",cat:"Mock",label:"FULL PHASE 1 MOCK 3 — fresh EduTap mock (2h timed)",hrs:2},
    {id:"mk3a",cat:"Mock",label:"Mock 3 analysis",hrs:1.5},
    {id:"rv38",cat:"Revision",label:"Phase 2 revision: Finance key formulas + Management key theories (2h — max Phase 2 daily from now)",hrs:2},
    {id:"g39",cat:"GA",label:"May GA FULL REVISION — all 4 sources, Jan–May cross-link",hrs:3},
  ],"MOCK 3 DONE | Target: 85–90/200 | Phase 2 revision ≤2h/day rule starts | GA: May COMPLETE ✓","");

  addDay("Jun 3","Day 40","Phase 2 — Final Push",[
    {id:"q39",cat:"Quant",label:"Quant: Targeted revision — Mock 3 weak topics",hrs:1.5},
    {id:"r39",cat:"Reasoning",label:"Reasoning: Targeted revision — Mock 3 weak topics",hrs:1.5},
    {id:"rv39",cat:"Revision",label:"Phase 2: ESI key topics revision (2h)",hrs:2},
    {id:"g40",cat:"GA",label:"Jun CurrentTap Part 1 — start June CA",hrs:3},
    {id:"rv40",cat:"Revision",label:"All Phase 1 formula/trick sheets review",hrs:1},
  ],"Quant+Reasoning targeted | Phase 2 ESI revised | GA: Jun CT Part 1","");

  addDay("Jun 4","Day 41","Phase 2 — MOCK DAY",[
    {id:"mk4",cat:"Mock",label:"FULL PHASE 1 MOCK 4 — TARGET 90+/200 (2h timed)",hrs:2},
    {id:"mk4a",cat:"Mock",label:"Mock 4 deep analysis — hitting 90? Where is the gap?",hrs:2},
    {id:"rv41",cat:"Revision",label:"Phase 2: Management case study revision + Finance PYQs (2h)",hrs:2},
    {id:"g41",cat:"GA",label:"Jun CurrentTap Part 2",hrs:2},
  ],"MOCK 4 DONE | TARGET 90+ | If 87+ → on track. If below → Jun 5 emergency sprint | GA: Jun CT Part 2","If Mock 4 < 87: Jun 5 = emergency weak topic sprint. If ≥90: Jun 5 = light revision only");

  addDay("Jun 5","Day 42","Phase 1 COMPLETE",[
    {id:"rv42a",cat:"Revision",label:"PHASE 1 COMPLETE — Final mind maps + formula cards all subjects (Quant, Reasoning, GA, English)",hrs:2},
    {id:"rv42b",cat:"Revision",label:"GA: Jan–May integrated cheat sheet final review",hrs:1},
    {id:"rv42c",cat:"Revision",label:"Phase 2: Finance + ESI + Management integrated revision (2h)",hrs:2},
    {id:"g42",cat:"GA",label:"Jun CurrentTap Part 3",hrs:2},
    {id:"rv42d",cat:"Revision",label:"Mock 4 remaining errors — final targeted fix (if any)",hrs:1},
  ],"PHASE 1 PREPARATION COMPLETE ✓ | All subjects done | 4 full mocks done | GA Jan–May done | Jun CA ongoing","JUN 5 HARD DEADLINE MET. Celebrate. Rest tonight.");

  addDay("Jun 6","Day 43","Phase 2 + P1 Maintenance",[
    {id:"rv43",cat:"Revision",label:"Phase 2: ESI full chapter revision (2h)",hrs:2},
    {id:"q40",cat:"Quant",label:"Quant: 25Q maintenance mock (1h)",hrs:1},
    {id:"r40",cat:"Reasoning",label:"Reasoning: 25Q maintenance mock (1h)",hrs:1},
    {id:"g43",cat:"GA",label:"Jun RBITap + Jun ReportsTap (combined 3h)",hrs:3},
    {id:"rv43b",cat:"Revision",label:"Phase 1 formula sheet + GA cheat sheet quick scan",hrs:1},
  ],"Phase 2 ESI revision | P1 maintenance | GA: Jun RBITap+ReportsTap done","");

  addDay("Jun 7","Day 44","Phase 2 + P1 Maintenance",[
    {id:"rv44",cat:"Revision",label:"Phase 2: Finance full chapter revision (2h)",hrs:2},
    {id:"q41",cat:"Quant",label:"Quant: 25Q maintenance",hrs:1},
    {id:"r41",cat:"Reasoning",label:"Reasoning: 25Q maintenance",hrs:1},
    {id:"g44",cat:"GA",label:"Jun SchemeTap + Jun CA Part 4",hrs:3},
    {id:"rv44b",cat:"Revision",label:"GA: Jun revision + Jan–Jun integrated final pass",hrs:1},
  ],"Phase 2 Finance revision | P1 maintenance | GA: Jun SchemeTap done","", true);

  addDay("Jun 8","Day 45","Phase 2 + P1 Maintenance",[
    {id:"rv45",cat:"Revision",label:"Phase 2: Management full revision (2h)",hrs:2},
    {id:"mk5",cat:"Mock",label:"FULL PHASE 1 MOCK 5 — maintenance (2h timed)",hrs:2},
    {id:"mk5a",cat:"Mock",label:"Mock 5 quick analysis (30 min)",hrs:0.5},
    {id:"g45",cat:"GA",label:"Jun CA ongoing — CurrentTap remaining parts",hrs:2},
    {id:"rv45b",cat:"Revision",label:"GA: Jan–Jun final cheat sheet complete",hrs:1},
  ],"Phase 2 Management revision | MOCK 5 done | GA ongoing | Cheat sheet done","Mock 5 target: maintain 88+. If dropped, identify why and fix in final 2 days");

  addDay("Jun 9","Day 46","Final Preparation",[
    {id:"rv46a",cat:"Revision",label:"All Phase 1 — light revision only: formula cards, GA cheat sheet, Reasoning tricks (2h)",hrs:2},
    {id:"rv46b",cat:"Revision",label:"Phase 2: Integrated revision — Finance+ESI+Management 30-min each (2h)",hrs:2},
    {id:"g46",cat:"GA",label:"June GA FULL REVISION — all available Jun sources (3h)",hrs:3},
    {id:"rv46c",cat:"Revision",label:"Final weak area note — last 3 things to remember per subject",hrs:1},
  ],"All subjects: final revision done | GA: June COMPLETE | Phase 2 integrated revision done","No new content. Only revision. Rest by 9 PM.");

  addDay("Jun 10","Day 47","FINAL DAY",[
    {id:"rv47a",cat:"Revision",label:"LIGHT REVISION ONLY — formula sheets + CA headlines + mind maps (2h)",hrs:2},
    {id:"rv47b",cat:"Revision",label:"Phase 2: 30-min each Finance, ESI, Management key theory recap (1.5h)",hrs:1.5},
    {id:"g47",cat:"GA",label:"Today's news scan only — 30 min Business Standard",hrs:0.5},
    {id:"rv47c",cat:"Revision",label:"Confidence review — mock scores trend, strong subjects noted, mindset reset",hrs:1},
  ],"55 DAYS COMPLETE ✓ | PHASE 1 READY | PHASE 2 READY | TOP 25 TARGET ON TRACK","Rest tonight. Sleep by 10 PM. You have done the work.");

  return days;
};

const INITIAL_DAYS = buildDays();

const CAT_COLORS = {
  Finance:   { bg:"rgba(250, 238, 218, 0.15)", text:"#F3C884", border: "#BA7517" },
  ESI:       { bg:"rgba(225, 245, 238, 0.15)", text:"#8AE2C3", border: "#1D9E75" },
  Management:{ bg:"rgba(251, 234, 240, 0.15)", text:"#F098B8", border: "#D4537E" },
  Quant:     { bg:"rgba(230, 241, 251, 0.15)", text:"#91C4F2", border: "#378ADD" },
  Reasoning: { bg:"rgba(238, 237, 254, 0.15)", text:"#A8A2F8", border: "#7F77DD" },
  GA:        { bg:"rgba(234, 243, 222, 0.15)", text:"#A5DB64", border: "#639922" },
  Mock:      { bg:"rgba(252, 235, 235, 0.15)", text:"#F28C8C", border: "#E24B4A" },
  Revision:  { bg:"rgba(241, 239, 232, 0.15)", text:"#D1CFC2", border: "#888780" },
};

export default function Planner() {
  // Application State
  const [daysData, setDaysData] = useState([]);
  const [checks, setChecks] = useState({});
  const [notes, setNotes] = useState({});
  const [selectedDay, setSelectedDay] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [view, setView] = useState("day"); 
  
  // Edit State
  const [editingTask, setEditingTask] = useState(null);
  const [newTaskMode, setNewTaskMode] = useState(false);
  const [taskForm, setTaskForm] = useState({ cat: "Finance", label: "", hrs: 1 });

  // CSS Injection for 3D and Animations
  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      :root {
        --bg-dark: #0B1120;
        --card-bg: rgba(30, 41, 59, 0.7);
        --glass-border: rgba(255, 255, 255, 0.1);
        --accent: #3B82F6;
      }
      body { background-color: var(--bg-dark); color: #F8FAFC; }
      .app-container { font-family: 'Inter', sans-serif; padding: 2rem; max-width: 1200px; margin: 0 auto; }
      
      /* 3D Glassmorphism Card Effect */
      .glass-card {
        background: var(--card-bg);
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        border: 1px solid var(--glass-border);
        border-radius: 16px;
        transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.4s ease;
        transform-style: preserve-3d;
      }
      .glass-card:hover {
        transform: perspective(1000px) rotateX(2deg) rotateY(-1deg) translateY(-4px);
        box-shadow: 0 20px 40px rgba(0,0,0,0.4), 0 0 20px rgba(59, 130, 246, 0.2);
      }
      
      /* Interactive Task Row */
      .task-row {
        transition: all 0.2s ease;
        border-bottom: 1px solid var(--glass-border);
      }
      .task-row:hover {
        background: rgba(255, 255, 255, 0.05);
        transform: scale(1.01) translateZ(10px);
      }
      
      /* Glowing Progress Bar */
      .glow-progress {
        box-shadow: 0 0 10px var(--accent), 0 0 20px var(--accent);
      }
      
      input, select, textarea {
        background: rgba(15, 23, 42, 0.6);
        border: 1px solid var(--glass-border);
        color: white;
        padding: 8px;
        border-radius: 8px;
        outline: none;
      }
      input:focus, select:focus, textarea:focus {
        border-color: var(--accent);
      }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  // Initialize Data
  useEffect(() => {
    const loadData = () => {
      const storedDays = localStorage.getItem("rbi_days");
      const storedChecks = localStorage.getItem("rbi_checks");
      const storedNotes = localStorage.getItem("rbi_notes");
      const storedDay = localStorage.getItem("rbi_day");

      setDaysData(storedDays ? JSON.parse(storedDays) : INITIAL_DAYS);
      if (storedChecks) setChecks(JSON.parse(storedChecks));
      if (storedNotes) setNotes(JSON.parse(storedNotes));
      if (storedDay) setSelectedDay(parseInt(storedDay) || 0);
      
      setLoaded(true);
    };
    loadData();
  }, []);

  const saveState = (key, value) => {
    localStorage.setItem(key, JSON.stringify(value));
  };

  const toggleCheck = (dayIdx, taskId) => {
    const key = `${dayIdx}_${taskId}`;
    const next = { ...checks, [key]: !checks[key] };
    setChecks(next);
    saveState("rbi_checks", next);
  };

  const handleSaveTask = () => {
    const updatedDays = [...daysData];
    if (newTaskMode) {
      const newTask = { ...taskForm, id: `custom_${Date.now()}` };
      updatedDays[selectedDay].tasks.push(newTask);
    } else {
      const taskIndex = updatedDays[selectedDay].tasks.findIndex(t => t.id === editingTask.id);
      updatedDays[selectedDay].tasks[taskIndex] = { ...editingTask, ...taskForm };
    }
    setDaysData(updatedDays);
    saveState("rbi_days", updatedDays);
    setEditingTask(null);
    setNewTaskMode(false);
  };

  const deleteTask = (taskId) => {
    const updatedDays = [...daysData];
    updatedDays[selectedDay].tasks = updatedDays[selectedDay].tasks.filter(t => t.id !== taskId);
    setDaysData(updatedDays);
    saveState("rbi_days", updatedDays);
  };

  if (!loaded) return <div style={{ color: "white", padding: "2rem" }}>Initializing War Room...</div>;

  const day = daysData[selectedDay];
  const completedTasks = day.tasks.filter(t => checks[`${selectedDay}_${t.id}`]).length;
  const totalTasks = day.tasks.length;
  const pct = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  return (
    <div className="app-container">
      {/* Header Panel */}
      <div className="glass-card" style={{ padding: "1.5rem", marginBottom: "2rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h1 style={{ margin: 0, fontSize: "24px", fontWeight: 700, letterSpacing: "-0.5px" }}>RBI Grade B Command Center</h1>
          <p style={{ margin: "4px 0 0", color: "#94A3B8", fontSize: "14px" }}>55-Day Strategic Execution Protocol</p>
        </div>
        <div style={{ display: "flex", gap: "10px" }}>
          <button onClick={() => setView("day")} style={{ padding: "8px 16px", borderRadius: "8px", border: "none", background: view === "day" ? "var(--accent)" : "rgba(255,255,255,0.1)", color: "white", cursor: "pointer", transition: "0.2s" }}>Focus Mode</button>
          <button onClick={() => setView("overview")} style={{ padding: "8px 16px", borderRadius: "8px", border: "none", background: view === "overview" ? "var(--accent)" : "rgba(255,255,255,0.1)", color: "white", cursor: "pointer", transition: "0.2s" }}>Radar View</button>
        </div>
      </div>

      {view === "day" ? (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 3fr", gap: "2rem" }}>
          
          {/* Left Navigation Sidebar */}
          <div className="glass-card" style={{ padding: "1rem", maxHeight: "70vh", overflowY: "auto" }}>
            <h3 style={{ fontSize: "12px", textTransform: "uppercase", color: "#64748B", margin: "0 0 1rem 0" }}>Timeline</h3>
            {daysData.map((d, i) => (
              <div 
                key={i} 
                onClick={() => { setSelectedDay(i); saveState("rbi_day", i); }}
                style={{
                  padding: "10px", borderRadius: "8px", cursor: "pointer", marginBottom: "4px",
                  background: i === selectedDay ? "rgba(59, 130, 246, 0.2)" : "transparent",
                  borderLeft: i === selectedDay ? "3px solid var(--accent)" : "3px solid transparent",
                  transition: "all 0.2s ease"
                }}
              >
                <div style={{ fontSize: "14px", fontWeight: i === selectedDay ? 600 : 400 }}>{d.date}</div>
                <div style={{ fontSize: "11px", color: "#94A3B8" }}>{d.phase}</div>
              </div>
            ))}
          </div>

          {/* Main Execution Card */}
          <div className="glass-card" style={{ padding: "0" }}>
            {/* Target Header */}
            <div style={{ padding: "1.5rem", background: "rgba(0,0,0,0.2)", borderBottom: "1px solid var(--glass-border)", borderRadius: "16px 16px 0 0" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "1rem" }}>
                <div>
                  <div style={{ fontSize: "14px", color: "var(--accent)", fontWeight: 600, letterSpacing: "1px", textTransform: "uppercase" }}>{day.phase}</div>
                  <h2 style={{ margin: "4px 0 0", fontSize: "28px" }}>{day.dayLabel} <span style={{ color: "#64748B", fontWeight: 400 }}>— {day.date}</span></h2>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: "32px", fontWeight: 700, color: pct === 100 ? "#4ADE80" : "white" }}>{pct}%</div>
                  <div style={{ fontSize: "12px", color: "#94A3B8" }}>{completedTasks} / {totalTasks} Completed</div>
                </div>
              </div>
              
              {/* Progress Bar */}
              <div style={{ height: "6px", background: "rgba(255,255,255,0.1)", borderRadius: "4px", overflow: "hidden" }}>
                <div className={pct > 0 ? "glow-progress" : ""} style={{ height: "100%", width: `${pct}%`, background: pct === 100 ? "#4ADE80" : "var(--accent)", transition: "width 0.5s ease" }}/>
              </div>
              
              <p style={{ margin: "1rem 0 0", fontSize: "13px", color: "#CBD5E1", lineHeight: 1.6 }}>🎯 <strong>Objective:</strong> {day.target}</p>
            </div>

            {/* Task List */}
            <div>
              {day.tasks.map((task) => {
                const isDone = checks[`${selectedDay}_${task.id}`];
                const col = CAT_COLORS[task.cat] || CAT_COLORS.Revision;
                
                return (
                  <div key={task.id} className="task-row" style={{ display: "flex", padding: "1rem 1.5rem", alignItems: "center", gap: "1rem", background: isDone ? "rgba(0,0,0,0.3)" : "transparent" }}>
                    <div onClick={() => toggleCheck(selectedDay, task.id)} style={{
                      width: "22px", height: "22px", borderRadius: "6px", border: `2px solid ${isDone ? col.border : "#64748B"}`,
                      background: isDone ? col.border : "transparent", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "0.2s"
                    }}>
                      {isDone && <span style={{ color: "white", fontSize: "14px" }}>✓</span>}
                    </div>
                    
                    <div style={{ flex: 1, opacity: isDone ? 0.5 : 1, transition: "0.3s" }}>
                      <span style={{ fontSize: "10px", padding: "3px 8px", borderRadius: "12px", background: col.bg, color: col.text, border: `1px solid ${col.border}`, fontWeight: 600 }}>{task.cat}</span>
                      <span style={{ fontSize: "12px", marginLeft: "8px", color: "#94A3B8" }}>⏱ {task.hrs}h</span>
                      <div style={{ marginTop: "6px", fontSize: "14px", textDecoration: isDone ? "line-through" : "none" }}>{task.label}</div>
                    </div>

                    <button onClick={() => { setEditingTask(task); setTaskForm(task); }} style={{ background: "transparent", border: "1px solid var(--glass-border)", color: "#94A3B8", padding: "6px 12px", borderRadius: "6px", cursor: "pointer" }}>Edit</button>
                  </div>
                );
              })}
            </div>

            {/* Editing / Adding Task Modal (Inline) */}
            {(editingTask || newTaskMode) && (
              <div style={{ padding: "1.5rem", background: "rgba(59, 130, 246, 0.1)", borderTop: "1px solid var(--glass-border)" }}>
                <h4 style={{ margin: "0 0 1rem", color: "var(--accent)" }}>{newTaskMode ? "Deploy New Task" : "Modify Parameters"}</h4>
                <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                  <input style={{ flex: 2 }} type="text" value={taskForm.label} onChange={e => setTaskForm({...taskForm, label: e.target.value})} placeholder="Task Description" />
                  <input style={{ flex: 1, maxWidth: "100px" }} type="number" step="0.5" value={taskForm.hrs} onChange={e => setTaskForm({...taskForm, hrs: parseFloat(e.target.value)})} placeholder="Hours" />
                  <select style={{ flex: 1 }} value={taskForm.cat} onChange={e => setTaskForm({...taskForm, cat: e.target.value})}>
                    {Object.keys(CAT_COLORS).map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div style={{ marginTop: "1rem", display: "flex", gap: "10px" }}>
                  <button onClick={handleSaveTask} style={{ background: "var(--accent)", color: "white", border: "none", padding: "8px 16px", borderRadius: "6px", cursor: "pointer" }}>Save</button>
                  <button onClick={() => { setEditingTask(null); setNewTaskMode(false); }} style={{ background: "transparent", border: "1px solid #64748B", color: "white", padding: "8px 16px", borderRadius: "6px", cursor: "pointer" }}>Cancel</button>
                  {editingTask && <button onClick={() => deleteTask(editingTask.id)} style={{ background: "#EF4444", color: "white", border: "none", padding: "8px 16px", borderRadius: "6px", cursor: "pointer", marginLeft: "auto" }}>Delete</button>}
                </div>
              </div>
            )}

            {/* Footer Actions */}
            <div style={{ padding: "1rem 1.5rem", display: "flex", justifyContent: "space-between", borderTop: "1px solid var(--glass-border)" }}>
              <button onClick={() => { setNewTaskMode(true); setTaskForm({ label: "", hrs: 1, cat: "Finance" }); }} style={{ background: "transparent", border: "1px dashed #64748B", color: "#CBD5E1", padding: "8px 16px", borderRadius: "8px", cursor: "pointer", display: "flex", alignItems: "center", gap: "8px" }}>
                <span>+</span> Add Custom Task
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="glass-card" style={{ padding: "2rem", display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: "1rem" }}>
          {/* Basic Overview Grid Implementation */}
          {daysData.map((d, i) => {
            const dc = d.tasks.filter(t => checks[`${i}_${t.id}`]).length;
            const progress = d.tasks.length === 0 ? 0 : (dc / d.tasks.length) * 100;
            return (
              <div key={i} onClick={() => { setView("day"); setSelectedDay(i); }} style={{ padding: "1rem", borderRadius: "12px", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.1)", cursor: "pointer", transition: "0.2s" }}>
                <div style={{ color: "#94A3B8", fontSize: "12px", marginBottom: "4px" }}>{d.date}</div>
                <div style={{ fontSize: "14px", fontWeight: 600, marginBottom: "12px" }}>{d.dayLabel}</div>
                <div style={{ height: "4px", background: "rgba(255,255,255,0.1)", borderRadius: "2px" }}>
                  <div style={{ height: "100%", width: `${progress}%`, background: progress === 100 ? "#4ADE80" : "var(--accent)" }} />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}