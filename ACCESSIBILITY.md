# Accessibility audit

Audited the five practice modes with axe-core WCAG 2 A/AA and 2.1 A/AA rules, plus keyboard and reduced-motion browser tests.

## Findings and fixes

- The reset button and several captions had low contrast. Their text colors were darkened.
- Crossover trait text failed contrast while dimmed and during its fade-in. Trait values now stay fully opaque; the appearance animation only moves the card.
- The canvas scene and trend chart needed text alternatives. The scene now exposes its current state, the chart names its current value, and Fitness can be inspected with a keyboard.
- The continuous animation was unsuitable for reduced-motion users. It now starts paused, and generation changes happen without a movement transition.
- Status updates now use a single polite live region, avoiding simultaneous announcements from the crossover overlay.
- The help button opens a labeled dialog, focuses its close button, supports Escape, and returns focus to the help button when closed.

## Verification

Run `npm test` to check all five modes and the keyboard/reduced-motion interactions. Automated checks cannot replace a screen-reader review of the course runner in its embedded CodeSignal frame; that remains a separate integration check.
