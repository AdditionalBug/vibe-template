# Engineering Guidelines & Standards

## 1. Coding Standards
- **Modularity**: Design small, reusable, single-responsibility functions and components.
- **Naming Conventions**:
  - `camelCase` for variables, function names, and methods.
  - `PascalCase` for classes, React/UI components, and TypeScript interfaces.
  - `UPPER_SNAKE_CASE` for global constants and environment variable keys.
  - `kebab-case` for file and directory names (e.g., `api-reference.md`).

## 2. Architecture Rules
- Keep domain logic decoupled from UI and transport layers.
- Place shared utilities in dedicated helper modules.
- Ensure all public functions and interfaces have clear comments or docstrings.

## 3. Version Control & Commits
- Follow Conventional Commits:
  - `feat:` for new capabilities.
  - `fix:` for bug fixes.
  - `docs:` for documentation updates.
  - `refactor:` for code restructuring without behavioral change.
  - `test:` for adding or updating tests.
  - `chore:` for build, dependency, or tooling maintenance.
