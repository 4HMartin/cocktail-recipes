# Cocktail Recipes APP - React Practice

### Core features for later documentation
- React Router DOM
- Zustand (Global state management with Slice Pattern) useAppStore.ts
  - Individual Slice recipeSlice.ts
  - Redux devtools via zustand/middleware
- Zod validations for API response
  - CategoriesAPIResponseSchema at recipes-schema.ts
- Generate recipes using AI
  - OpenRouter.ai: Using free models as 'minimax/minimax-m2.7:free'.
  - Package - '@openrouter/ai-sdk-privider'[3.0.0] Connector & Package - 'ai' Stream text functionalities 
  - List of available free models: https://openrouter.ai/models?variant=free&output_modalities=text&order=latency-low-to-high
  - Package - 'react-markdown' + 'remark-gfm': Markdown renderer component that 're-parses' the string on every render.