# AI Agent Development Monorepo

A pnpm workspace with Turborepo for AI development demos and code samples.

## Structure

```
ai-agent/
├── apps/           # Full applications
├── packages/       # Shared libraries
│   └── shared/     # Common utilities and types
├── demos/          # AI demo projects
│   └── openai-chat/  # OpenAI chat example
├── turbo.json      # Turborepo config
└── pnpm-workspace.yaml
```

## Getting Started

```bash
# Install dependencies
pnpm install

# Run all demos in dev mode
pnpm dev

# Build all packages
pnpm build

# Run a specific demo
pnpm --filter @ai-demos/openai-chat dev
```

## Adding a New Demo

1. Create a new folder in `demos/`
2. Add a `package.json` with name `@ai-demos/<demo-name>`
3. Import shared utilities from `@ai-demos/shared`

## Environment Variables

Create a `.env` file in the demo folder:

```
OPENAI_API_KEY=your-key-here
```
