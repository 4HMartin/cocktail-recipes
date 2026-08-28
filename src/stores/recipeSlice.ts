import type { StateCreator } from "zustand"
import {getCategories, getRecipes} from "../services/RecipeService.ts";
import type {Categories, Drinks, SearchFilters} from "../types";

export type RecipesSliceTypes = {
    categories: Categories
    drinks: Drinks
    fetchCategories: () => Promise<void>
    searchRecipes: (searchFilters: SearchFilters) => Promise<void>
}

export const createRecipeSlice: StateCreator<RecipesSliceTypes> = (set) => ({
    categories: {
        drinks: []
    },
    drinks: {
      drinks: []
    },
    fetchCategories: async () => {
        const categories = await getCategories();
        set({
            categories: categories,
        })
    },
    searchRecipes: async (searchFilters) => {
        const drinks = await getRecipes(searchFilters);
        set({
            drinks: drinks
        })
    }
})