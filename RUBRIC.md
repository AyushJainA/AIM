# RUBRIC — How AI feedback is scored (used by the evaluator prompt)

This rubric maps qualitative criteria to a 0–10 numeric score. The AI should evaluate clarity, correctness, completeness and edge-handling of the described business logic relative to the supplied field mapping.

Scoring guidance (0–10)
- 0–2: Unusable / contradictory
  - Business logic missing essential steps or contains contradictions.
  - Example: required fields referenced do not exist in fieldData.
- 3–4: Very poor
  - Some intent present but key conditions or order missing.
- 5–6: Acceptable / partial
  - Core flow described but missing edge cases, validations, error handling, or data constraints.
- 7–8: Good
  - Clear flow, covers main validations and typical edge cases; minor ambiguity only.
- 9: Very good
  - Comprehensive, explicit conditions, handles major edge cases, mentions constraints and expected formats.
- 10: Excellent
  - Correct, unambiguous, includes validation rules, error paths, examples or sample data, and clear ordering of steps.

Evaluation checklist (for feedback text)
- Clarity (0–3): Are steps clearly ordered and unambiguous?
- Correctness (0–3): Does logic use only available fields and produce determinable outcomes?
- Completeness (0–2): Are edge-cases / validations mentioned (e.g., null handling, ranges, data types)?
- Actionability (0–2): Does feedback provide clear next steps or fixes?

Example mapping
- Clarity 2 + Correctness 2 + Completeness 1 + Actionability 1 = 6/10

Usage
- The backend currently asks Gemini to return a JSON: {"score": <number>, "feedback": "<text>"}.
- The `feedback` should be under ~150 words and reference missing fields or suggested validations where applicable.

Suggested short feedback templates the AI can use
- Positive: "Clear workflow. Ensure field X is non-null and format Y (ISO date). Consider adding validation for Z."
- Improvement: "Ambiguous handling when status == 'pending' — specify who transitions state and validation for amount ranges."

Links
- Backend prompt / parsing: [backend/server.js](backend/server.js)
- Frontend submit page (what user sends): [frontend/src/pages/Submit.js](frontend/src/pages/Submit.js)