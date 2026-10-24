# Soul Project (Template)

[![CI/CD Pipeline](https://github.com/organization/soul/actions/workflows/ci-cd.yml/badge.svg)](.github/workflows/ci-cd.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## Overview
Soul is a modern web application designed for performance, modularity, and maintainability.

## Quick Start
```bash
# 1. Clone repository & configure environment
cp .env.example .env

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

For detailed setup instructions, see the [Setup Guide](docs/setup.md).

## Project Structure
```text
.
├── .github/
│   └── workflows/
│       └── ci-cd.yml             # Automated testing, linting, and deployment pipeline
├── .cursor/ or .windsurf/        # IDE / AI Agent specific configurations
│   └── rules/
├── docs/
│   ├── architecture.md           # System design, data flow, and tech stack choices
│   ├── api-reference.md          # API endpoints and integration guides
│   └── setup.md                  # Local environment setup instructions
├── src/                          # Application source code
├── tests/                        # Automated unit and integration tests
├── .env.example                  # Template for required environment variables
├── .gitignore                    # Files and directories to ignore in version control
├── AGENTS.md                     # Core instructions and behavioral guidelines for AI coding agents
├── GUIDELINES.md                 # Coding standards, naming conventions, and architecture rules
├── WORKFLOW.md                   # Step-by-step developer and release workflows
└── README.md                     # Project overview, quick start, and badge status
```

## Documentation
- [Architecture & Design](docs/architecture.md)
- [API Reference](docs/api-reference.md)
- [Setup Instructions](docs/setup.md)
- [Coding Guidelines](GUIDELINES.md)
- [Developer Workflow](WORKFLOW.md)
- [Agent Directives](AGENTS.md)
