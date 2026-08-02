# Crypto Futures Academy — Architecture Blueprint

**Product:** Crypto Futures Academy  
**Tagline:** Trade with Probabilities. Protect Your Capital. Master Your Process.  
**Status:** Accepted — guides implementation  
**Stack baseline:** Next.js 15 App Router, React 19, TypeScript strict, Tailwind v4, shadcn/ui, Zustand, TanStack Query, Motion — see [overview.md](./overview.md), [AGENTS.md](../AGENTS.md)

Related ADRs: [ADR-006](./decision-records.md#adr-006-dark-mode-only-product-theme), [ADR-007](./decision-records.md#adr-007-process-scored-simulator)

---

## 1. Product Vision

Crypto Futures Academy is a **premium educational SaaS** that teaches crypto futures trading as a **probabilistic decision-making craft**, not a get-rich scheme.

**What we sell:** Clarity, discipline, and process — through interactive lessons, visual storytelling, risk tools, and a practice simulator.

**What we never sell:** Guaranteed profits, “secret setups,” reckless leverage, or live execution. All market activity is **simulated and clearly labeled**.

**North-star outcome:** A beginner who completes Levels 1–7 can explain *why* they size a position, where invalidation sits, and how to review a trade without emotional storytelling — then demonstrate that in the simulator.

**Commercial posture:** Desktop-first premium app feel (TradingView × Linear × Stripe). Free learning core + paid practice depth (simulator scenarios, advanced analytics, replay) is the intended monetization path; auth and billing ship after the learning loop is excellent.

---

## 2. Design Philosophy

| Principle | Meaning |
|-----------|---------|
| **Desktop app, not brochure site** | Dense, calm chrome; persistent nav; keyboard-first; no marketing clutter inside the product shell |
| **Dark mode only** | Single visual universe; reduce theme branching; professional terminal aesthetic |
| **Minimal & legible** | One primary action per view; generous negative space; typography does hierarchy, not boxes |
| **Glass where it clarifies** | Soft translucent panels for overlays/toolbars — never as decoration on every surface |
| **Motion as teaching** | Animate structure breaks, stop hunts, and risk — not bounce for delight |
| **Honesty in UI copy** | Disclaimers, “simulated,” risk framing; never hype language |
| **Cards sparingly** | Cards only when they bound an interaction (lesson card, trade ticket); content sections stay open |

Inspiration: TradingView (chart primacy) · Linear (density + keyboard) · Apple (restraint) · Raycast (command feel) · Framer (motion craft) · Figma (spatial clarity) · Stripe (trust + typography).

---

## 3. Learning Philosophy

1. **Learn by doing** — every lesson includes at least one manipulative.
2. **Visual before verbal** — chart/animation first; short prose second.
3. **Simple → advanced** — unlock by competency, not calendar.
4. **Practice closes every module** — no “read-only” module endings.
5. **Immediate feedback** — correct/incorrect with *why*, tied to process (not P&L alone).
6. **Process over outcomes** — scoring weights plan adherence, risk, and review quality above profit.
7. **Spaced retrieval** — quizzes + “mistake replay” from journal/simulator.
8. **Safety framing** — leverage, liquidation, and FOMO lessons emphasize capital preservation.

Pedagogical pattern per lesson: **Hook → Concept → Interact → Check → Reflect → Practice link**.

---

## 4. User Personas

- **P1 — Nova (Primary):** Curious beginner — safe sandbox, plain language, visual leverage/liquidation.
- **P2 — Marcus:** Spot → futures — derivatives mechanics, position sizing.
- **P3 — Riley:** Inconsistent intermediate — checklists, daily loss limits, psychology + journal.
- **P4 — Sam:** Discipline seeker — workflow, review loops, habit systems without casino gamification.

---

## 5. User Journeys

Primary: Open → Onboarding → Home → Academy (structure → trend → levels → liquidity → volume → entries → risk) → Simulator → Review → Repeat.

Onboarding (5–8 min): Welcome → Experience select → Risk pledge → Micro-demo (mark HH) → Home with next lesson.

Simulator: Scenario → Plan → Execute → Manage → Debrief scorecard → Journal → Remedial lesson.

---

## 6. Information Architecture

| Area | Route pattern |
|------|----------------|
| Home | `/` |
| Academy | `/learn`, `/learn/[level]`, `/learn/[level]/[slug]` |
| Simulator | `/practice/simulator`, `/practice/simulator/[scenarioId]` |
| Replay | `/practice/replay` |
| Journal | `/journal`, `/journal/[entryId]` |
| Analytics | `/analytics` |
| Calculators | `/tools/risk`, `/tools/position-size` |
| Glossary | `/glossary`, `/glossary/[term]` |
| Achievements | `/achievements` |
| Settings | `/settings` |
| Onboarding | `/onboarding` |
| Account / billing | `/settings/account`, `/settings/billing` |
| CMS preview | `/cms` |
| AI tutor | `/tutor` |

Content hierarchy: **Level → Module → Lesson → Steps → Checkpoint → Practice bridge**.

---

## 7. Feature Hierarchy

- **P0:** Onboarding, Home, Academy L1–L2, Lesson player, Chart overlays, Progress, Glossary, Position Size Calculator, Settings
- **P1:** Simulator v1, Risk Calculator, Journal, XP/badges, L3–L5
- **P2:** L6–L9, Analytics, Mistake analysis, Goals, Market Replay
- **P3:** Auth, sync, billing, CMS, AI tutor

---

## 8. Module Breakdown

| Product module | Feature folder(s) |
|----------------|-------------------|
| Home | `features/home/` |
| Learning Academy | `features/academy/` |
| Interactive Lessons | `features/lessons/` |
| Trading Simulator | `features/simulator/` |
| Market Replay | `features/replay/` |
| Journal | `features/journal/` |
| Analytics | `features/analytics/` |
| Risk / Position Size | `features/risk-tools/` |
| Glossary | `features/glossary/` |
| Achievements / XP | `features/progress/` |
| Settings / Account | `features/settings/` |
| Chart engine | `features/chart/` |
| Onboarding | `features/onboarding/` |
| Command palette | `features/command-palette/` |
| Auth / billing / sync | `features/saas/` |
| CMS | `features/cms/` |
| AI tutor | `features/tutor/` |

Curriculum levels L1–L9 map to [docs/trading/](../docs/trading/) where definitions exist.

---

## 9. Navigation Map

**Primary nav:** Home · Learn · Practice · Journal · Analytics · Tools  

**Secondary:** Glossary · Achievements · Tutor · Settings  

**Keyboard:** `⌘K` palette · `J/K` lesson steps · `Esc` close overlays

---

## 10. Folder Architecture

```
app/(app)/          # product shell routes
features/<name>/    # domain modules
shared/content/     # lesson manifests
shared/scoring/     # process scoring
shared/components/  # cross-feature UI
components/layout/  # AppShell, Sidebar, TopBar
components/ui/      # shadcn primitives
utils/              # pure helpers (sizing math)
```

Rules: `app/` thin · no cross-feature imports · extract to `shared/` at second consumer · Zod at boundaries.

---

## 11. Component Inventory

Shell: `AppShell`, `SidebarNav`, `TopBar`, `CommandPalette`, `PageHeader`, `FocusModeFrame`  

Learning: `LevelMap`, `ModuleCard`, `LessonPlayer`, `QuizPanel`, `PracticeBridge`, `ProgressRing`  

Chart: `ChartCanvas`, `CandleLayer`, `OverlayLayer`, `PlaybackControls`  

Simulator: `AccountStrip`, `OrderTicket`, `PositionPanel`, `TradeScorecard`, `MistakeList`  

Tools: `PositionSizeForm`, `RiskRewardVisualizer`, `DailyLossGuard`  

Progress: `JournalEditor`, `SkillRadar`, `EquityCurve`, `StreakWidget`, `BadgeGrid`  

System: `GlossaryTerm`, `DisclaimerBanner`, `EmptyState`

---

## 12. Animation Philosophy

Purposeful teaching motion; token durations; honor `prefers-reduced-motion`. No bounce on financial controls; no confetti for P&L wins. See [docs/animation-system.md](../docs/animation-system.md).

---

## 13. Design System Overview

Dark-only product theme (ADR-006). Semantic surfaces + chart tokens. Lucide icons. Calm, precise voice with educational disclaimers. Source of truth: `app/globals.css` + [design-system/](../design-system/).

---

## 14. Educational Strategy

**Skills:** Structure · Trend · Liquidity · Volume · Entries · Risk · Management · Emotion · Review  

**Scoring:** Process score = risk adherence + plan completeness + rule compliance + review depth. PnL is contextual only.

Content pipeline: `docs/trading/` → `shared/content/` manifests → UI.

---

## 15. Simulator Roadmap

| Version | Capabilities |
|---------|----------------|
| v0 | Scripted candles in lessons |
| v1 | Seeded scenarios, long/short, SL/TP, partials, daily loss halt, scorecard |
| v2 | Scenario library, checklist gate, journal auto-draft |
| v3 | Market replay (historical scrub, hide future) |
| v4 | MTF, funding/OI scenarios |

Always label: **Simulated — not real market data / not real funds.**

---

## 16. Technical Architecture

- React Query: catalog, progress (synced), glossary, scenarios  
- Zustand: chart tools, lesson UI, simulator session, sidebar  
- URL: lesson slug, scenario id, glossary term  
- Pure `shared/scoring` + `utils/` for math  
- Phase 1 persistence: localStorage; Phase 5: auth + cloud sync  

---

## 17. Future Expansion Ideas

Auth sync, Stripe tiers, CMS/MDX, curriculum-bound AI tutor, workshops, mobile companion, process benchmarks (not PnL leaderboards).

---

## 18. Development Phases

| Phase | Theme | Outcome |
|-------|--------|---------|
| 0 | Foundation | Shell, dark tokens, routes, chart scaffold, lesson schema |
| 1 | Learn MVP | Onboarding, Home, L1–L2, glossary, progress, position size |
| 2 | Practice MVP | Simulator v1, risk tools, journal, XP, L3–L5 |
| 3 | Pro loop | L6–L9, analytics, goals, checklist, scenarios |
| 4 | Replay | Market replay, export/import, polish |
| 5 | SaaS | Auth, sync, billing, CMS, AI tutor |

---

## 19. Risks and Mitigation

Scope explosion → phase gates. Gamification → process-weighted XP. Live-trading confusion → sim labels. Domain accuracy → `docs/trading/`. Local data loss → export/import then sync.

---

## 20. Implementation Roadmap

1. App shell + nav  
2. Lesson manifest schema  
3. Chart teaching MVP  
4. Lesson player  
5. Onboarding + Home  
6. L1–L2 content  
7. Position size calculator  
8. Simulator v1  
9. Journal + scorecard  
10. Expand levels, analytics, replay, SaaS  

See prioritized backlog in the original product brief; implementation tracks Phases 0–5 in this repository.
