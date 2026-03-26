# Futurewave Energy Solutions

## Current State
New project — no existing application files.

## Requested Changes (Diff)

### Add
- Landing page with hero section: headline, subheadline, CTA button
- Problem section: 4 pain points (unreliable electricity, expensive fuel, confusing options, costly mistakes)
- How It Works: 3-step visual flow
- Multi-step intake form (5 questions): biggest issue, building type, monthly spend, current setup, budget range
- Recommendation engine: client-side logic mapping user inputs to a solution + price range
- Recommendation result view: solution name, explanation, estimated cost range, CTA
- Provider matching view: 2–3 static provider cards with name, price tier, description, reliability score, Connect Me CTA
- Trust section: transparency messaging
- Footer: about, contact, WhatsApp link

### Modify
N/A

### Remove
N/A

## Implementation Plan
1. Minimal Motoko backend (stub — no real data storage needed for MVP)
2. React frontend with page/view state machine: landing → form (steps 1–5) → recommendation → providers
3. Client-side recommendation logic function: takes 5 inputs, returns { solution, explanation, priceRange }
4. Static provider data (3 providers) rendered as cards
5. Mobile-first layout, green/white/neutral palette, clear CTAs
