# Cocktail Recipes App

A React + TypeScript practice project for browsing cocktail recipes via [TheCocktailDB](https://www.thecocktaildb.com/api.php) API, saving favorites, and generating original drink recipes with AI.

## Features

- **Search & browse** — filter cocktails by category and ingredient/name using TheCocktailDB public API.
- **Recipe detail modal** — view ingredients, measures, and instructions for a selected drink.
- **Favorites** — add/remove drinks from a favorites list, persisted to `localStorage`.
- **AI recipe generation** — describe a drink in natural language and get a streamed, markdown-formatted recipe from an LLM via OpenRouter.
- **Toast notifications** — lightweight feedback for validation errors and favorite actions.

## Tech Stack

| Concern | Library |
|---|---|
| UI framework | [React 19](https://react.dev/) + TypeScript |
| Build tool | [Vite 8](https://vite.dev/) (`@vitejs/plugin-react`) |
| Routing | [React Router DOM v7](https://reactrouter.com/) |
| Global state | [Zustand 5](https://zustand.docs.pmnd.rs/) (slice pattern) + `zustand/middleware` devtools |
| Schema validation | [Zod 4](https://zod.dev/) |
| HTTP client | [Axios](https://axios-http.com/) |
| Styling | [Tailwind CSS v4](https://tailwindcss.com/) (via `@tailwindcss/vite`) |
| Headless UI components | [`@headlessui/react`](https://headlessui.com/), [`@heroicons/react`](https://heroicons.com/) |
| AI text generation | [Vercel AI SDK (`ai`)](https://ai-sdk.dev/) + [`@openrouter/ai-sdk-provider`](https://openrouter.ai/) |
| Markdown rendering | [`react-markdown`](https://github.com/remarkjs/react-markdown) + [`remark-gfm`](https://github.com/remarkjs/remark-gfm) |
| Linting | ESLint 10 + `typescript-eslint` |

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── DrinkCard.tsx
│   ├── Header.tsx        # Nav + home search form
│   ├── Modal.tsx          # Recipe detail modal (Headless UI Dialog)
│   └── Notification.tsx   # Toast notification
├── layouts/
│   └── Layout.tsx         # App shell: Header, <Outlet/>, Modal, Notification
├── views/                # Route-level pages
│   ├── Index.tsx           # Search results grid
│   ├── Favorites.tsx        # Saved favorites grid
│   └── GenerateAI.tsx        # AI recipe generator
├── stores/               # Zustand slices, combined in useAppStore.ts
│   ├── useAppStore.ts       # Combines all slices with devtools middleware
│   ├── recipeSlice.ts        # Categories, search results, selected recipe, modal state
│   ├── favoritesSlice.ts      # Favorites list + localStorage persistence
│   ├── notificationSlice.ts    # Toast state
│   └── aiSlice.ts               # AI generation state (streaming)
├── services/             # External API calls
│   ├── RecipeService.ts     # TheCocktailDB requests + Zod parsing
│   └── AIService.ts          # OpenRouter streamText call
├── lib/
│   ├── axios.ts             # Axios instance (TheCocktailDB base URL)
│   └── ai.ts                 # OpenRouter provider instance
├── utils/
│   └── recipes-schema.ts    # Zod schemas for all API responses
├── types/
│   └── index.ts              # Types inferred from Zod schemas
├── router.tsx             # BrowserRouter + lazy-loaded routes
├── main.tsx                # App entry point
└── index.css               # Tailwind import + custom keyframes
```

## State Management

The app uses **Zustand's slice pattern**: each domain of state lives in its own `StateCreator`, and all slices are combined into a single store in `src/stores/useAppStore.ts`, wrapped with the `devtools` middleware for Redux DevTools support.

- `recipeSlice` — categories, search results, selected recipe, modal visibility.
- `favoritesSlice` — favorites array; reads/writes `localStorage` under the `favorites` key; depends on `notificationSlice` for toast feedback (cross-slice access via `get`/`set`/`api`).
- `notificationSlice` — transient toast state with an auto-hide timeout.
- `aiSlice` — holds the streamed AI response string and an `isGenerating` flag.

## Data Fetching & Validation

All responses from TheCocktailDB are parsed through **Zod schemas** (`src/utils/recipes-schema.ts`) via `safeParse`, and the corresponding TypeScript types are inferred from those schemas (`src/types/index.ts`) rather than hand-written — schema and type stay in sync by construction.

## AI Recipe Generation

`src/views/GenerateAI.tsx` submits a free-text prompt (e.g. *"A drink made with vodka and mango"*) to `generateRecipe` in `aiSlice`, which calls `AIService.generateRecipe`:

```ts
streamText({
  model: openRouter('minimax/minimax-m2.7:free'),
  prompt,
  instructions: 'You are a professional bartender with over 50 years experience...',
  temperature: 0,
});
```

The response is consumed as an async text stream and appended to `aiSlice.recipe` chunk by chunk, then rendered with `react-markdown` + `remark-gfm` (GitHub-flavored markdown: tables, strikethrough, task lists, etc.).

> **Model note:** Uses a free-tier model from OpenRouter (`minimax/minimax-m2.7:free`). See the [list of available free models](https://openrouter.ai/models?variant=free&output_modalities=text&order=latency-low-to-high) to swap models.

## Getting Started

### Prerequisites

- Node.js (a version compatible with Vite 8 / React 19; Node 20+ recommended)
- An [OpenRouter](https://openrouter.ai/) API key for the AI generation feature

### Installation

```bash
npm install
```

### Environment Variables

Create a `.env.local` file in the project root:

```
VITE_OPENROUTER_KEY=your_openrouter_api_key
```

This is read in `src/lib/ai.ts` via `import.meta.env.VITE_OPENROUTER_KEY` and passed to `createOpenRouter`.

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Type-check (`tsc -b`) and build for production |
| `npm run lint` | Run ESLint over the project |
| `npm run preview` | Preview the production build locally |

## Routes

| Path | View | Notes |
|---|---|---|
| `/` | `Index` | Home page with search form (in `Header`) and results grid |
| `/favorites` | `Favorites` | Lazy-loaded; saved recipes |
| `/generate` | `GenerateAI` | Lazy-loaded; AI-powered recipe generator |

Route-level views (`Favorites`, `GenerateAI`) are code-split with `React.lazy` + `Suspense`.

## External API

Recipe data comes from **TheCocktailDB** (`https://www.thecocktaildb.com/api/json/v1/1`), configured as the Axios base URL in `src/lib/axios.ts`. Endpoints used:

- `GET /list.php?c=list` — categories
- `GET /filter.php?c={category}&i={ingredient}` — filtered search
- `GET /lookup.php?i={id}` — full recipe by ID

## License

Not specified — practice/portfolio project.
