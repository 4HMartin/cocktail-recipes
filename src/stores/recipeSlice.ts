import type { StateCreator } from "zustand"
import {getCategories, getRecipeById, getRecipes} from "../services/RecipeService.ts";
import type {Categories, Drink, Drinks, SearchFilters, Recipe} from "../types";

export type RecipesSliceTypes = {
    categories: Categories
    drinks: Drinks
    selectedRecipe: Recipe
    modal: boolean

    fetchCategories: () => Promise<void>
    searchRecipes: (searchFilters: SearchFilters) => Promise<void>
    selectRecipe: (id: Drink['idDrink']) => Promise<void>
    closeModal: () => void
}

export const createRecipeSlice: StateCreator<RecipesSliceTypes> = (set) => ({
    categories: {
        drinks: []
    },
    drinks: {
      drinks: []
    },
    selectedRecipe: {} as Recipe,
    modal: false,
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
    },
    selectRecipe: async (id) => {
        const selectedRecipe = await getRecipeById(id);
        set({
            selectedRecipe: selectedRecipe,
            modal: true
        })
    },
    closeModal: () => set({
        modal: false,
        selectedRecipe: {} as Recipe,
    })
})