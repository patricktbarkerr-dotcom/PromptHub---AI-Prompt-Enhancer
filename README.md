# PromptHub---AI-Prompt-Enhancer
GitHub for AI prompts — version-controlled prompt repositories with immutable commit history, curated prompt exploration, and a built-in AI Prompt Upgrader that turns rough ideas into structured, high-standard meta-prompts.

# PromptHub — AI Prompt Enhancer & Version Control

**GitHub for AI prompts.** Store prompts in private repositories, track every edit with immutable version history and commit messages, explore curated starter prompts, and upgrade rough ideas into high-standard meta-prompts with one click.

---

## Key Features

- **AI Prompt Upgrader**: Paste any rough or vague request and automatically transform it into a structured, two-phase meta-prompt (Clarifying Questions → High-Standard Execution) ready for ChatGPT, Claude, or Gemini.
- **Immutable Version Control**: Every edit creates a new numbered version with a required commit message (up to 72 characters). History is never rewritten.
- **Non-Destructive Restore & Diff Viewer**: Compare any two versions line-by-line and restore older versions as a new commit (`Restore v N`).
- **Curated Explore Catalogue**: Browse and fork starter prompts across Writing, Coding, Marketing, Research, and Support directly into your own repositories.
- **Zero-Database Instant Load**: Runs fast out of the box with browser-side persistence and JSON backup/restore.

---

## Project Structure

```text
├── index.html        # Complete frontend application
└── api/
    └── improve.js    # Vercel serverless function for Gemini AI prompt upgrades
