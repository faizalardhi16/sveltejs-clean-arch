# Svelte.js Clean Architecture

Base project for **SvelteKit + TypeScript** with **Clean Architecture**, protected routes, Tailwind CSS.

## Architecture
```
src/
├── domain/           # Entities, Repository interfaces
├── application/      # Use cases
├── infrastructure/   # API client, Repository implementations
├── presentation/     # Stores, Components
└── routes/           # SvelteKit file-based routing (protected via layout)
```

## Quick Start
```bash
git clone https://github.com/faizalardhi16/sveltejs-clean-arch.git
cd sveltejs-clean-arch
npm install
npm run dev
```

## License: MIT
