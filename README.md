# LevelLens Research — v0.1.0 (preview)

LevelLens is an independent, dependency-free toolkit for turning explicitly stated, timestamped market commentary notes into a small research dataset. It preserves the original source line and flags ambiguous lines for manual review. The browser app also includes a hypothetical cash-funded risk calculator, a local journal, CSV export, and a copyable prompt for a user-authorized language model.

**Not** a trading signal generator, recommendation service or broker connection. It ships with fictional examples only. There are no credentials, external market feeds, model API calls, user telemetry, or real trades. The parser is deterministic; the AI prompt can be used manually but a model is not bundled or connected.

## Why it exists
Researchers often need to preserve the source timestamp and distinguish stated levels from speculation before testing ideas. LevelLens creates a traceable input for paper research. The baseline abstains on conditional, approximate, or multi-value lines rather than fabricating prices. It is not a full natural language extraction system and may miss or misread complex wording.

## Run locally
- Browser: open `web/index.html` in a modern browser. No server required. Use the sample or notes you have permission to process.
- CLI: Node.js 18+; no npm install or external dependencies.

```sh
npm test
npm run demo
node bin/levellens.cjs test/fixtures.txt --csv
node bin/levellens.cjs test/fixtures.txt --prompt --symbol DEMO
```

Supported literal forms: Support, Resistance, Entry, Target, Stop or Stop-loss, Pivot, VWAP and No-trade lower-upper, optionally prefixed with `[MM:SS]`. One level per line. Ambiguous statements go into a review array. All supplied sample numbers are invented.

Output fields: line (1-based), time (empty if absent), type, level, upper (for range only), evidence. CSV includes accepted rows only; inspect JSON before use. No live data is supplied or inferred.

## Risk calculator
The formula is arithmetic only. It needs user-supplied capital, risk %, entry, stop and target, validates direction, and reports an illustrative budget, reward/risk ratio and whole-share quantity capped by cash capital. It does not account for fees, gaps, slippage, leverage or options. Losses can exceed the model. Do not rely on it for live decisions.

## Privacy and data
Notes and journal data remain in the browser (journal uses local storage). CLI reads only the file or stdin provided. No network calls. If you copy a prompt into a separate service, verify its terms and share only information you are permitted to share. Don't submit proprietary, customer or personal data in public issues.

## Development and roadmap
- [x] Literal parser, ambiguity review, evidence columns, CSV export, standalone CLI, browser demo, hypothetical scenario math.
- [ ] Add a held-out synthetic dataset for conditional language, duplicate/conflicting levels and Telugu/English notes, with reported precision/recall and abstention.
- [ ] Add an optional model adapter only after legitimate model access is available; keep deterministic validation and a user-reviewed evidence trail. Do not claim API access or current AI inference.
- [ ] Collect genuine feedback from consenting users and fix reproducible issues.
- [ ] Maintain changelog and tagged releases as improvements are actually shipped.

No adoption, commercial customers or production use is claimed. No company registration, paid model or external service is needed to run the current release.

See CONTRIBUTING.md, SECURITY.md and LICENSE. Released under the MIT license.
