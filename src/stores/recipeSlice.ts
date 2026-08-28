import type { StateCreator } from "zustand"
import { getCategories } from "../services/RecipeService.ts";
import type {Categories, SearchFilters} from "../types";

export type RecipesSliceTypes = {
    categories: Categories
    fetchCategories: () => Promise<void>
    searchRecipes: (searchFilters: SearchFilters) => Promise<void>
}

export const createRecipeSlice: StateCreator<RecipesSliceTypes> = (set) => ({
    categories: {
        drinks: []
    },
    fetchCategories: async () => {
        const categories = await getCategories();
        set({
            categories: categories,
        })
    },
    searchRecipes: async (searchFilters) => {
        console.log(searchFilters);
    }
})