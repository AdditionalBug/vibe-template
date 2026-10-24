# AGENTS.md

## Role & Objectives
This repository contains guidelines for AI coding assistants and autonomous agents collaborating on the codebase.

### General Behavioral Rules
1. **Understand First**: Always inspect relevant files and context before proposing or implementing changes.
2. **Follow Project Standards**: Strictly adhere to the project conventions specified in [GUIDELINES.md](file:///c:/Users/Romi/Documents/code/web/soul/GUIDELINES.md) and workflows in [WORKFLOW.md](file:///c:/Users/Romi/Documents/code/web/soul/WORKFLOW.md).
3. **Verify and Test**: Never assume code works without verification. Run automated tests, check for syntax errors, and inspect modified files.
4. **Preserve Integrity**: Do not overwrite or remove existing documentation, tests, or working code unless explicitly requested.
5. **Security & Secrets**: Never hardcode credentials, secrets, or API keys into source code. Always use `.env` via [.env.example](file:///c:/Users/Romi/Documents/code/web/soul/.env.example).

### Communication Protocol
- Provide clear, concise explanations of changes and decisions.
- Use clickable markdown links to relevant files when referencing them.
