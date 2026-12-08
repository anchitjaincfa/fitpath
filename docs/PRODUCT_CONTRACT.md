# FitPath product contract

FitPath answers two separate questions: can the item physically traverse the entered route, and has the user completed the building-readiness checklist?

## Verdict discipline

- **Fits** requires confirmed measurements and a continuously certified, buffered route through every coupled checkpoint.
- **Doesn't fit** is reserved for whitelisted mathematical impossibility proofs on confirmed true rectangular boxes, using raw bounds and no comfort buffer.
- **Needs verification** covers missing or estimated values, stairs, irregular shapes, buffer-only failures, unsupported compound scenes, uncertain hardware, and failed searches without proof.

Approval arithmetic rounds items up and spaces down. Impossibility arithmetic uses the item's confirmed lower bound rounded down and the space's upper bound rounded up. The default total clearance buffer is 51 mm.

Feature separation is the closest-edge straight-line gap. Features join when this gap is at most the maximum horizontal reach of any permitted carry attitude; transitive components are evaluated together. Door leaves, hardware through the tallest carry position, nearby recesses, and ceiling changes are part of the scene.

The MVP is a static export with no API, database, account, analytics, external scripts, automated retailer extraction, building database, computer vision, payments, or public report links. Data remains in the browser.
