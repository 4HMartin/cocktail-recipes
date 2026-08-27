import type { StateCreator } from "zustand"
import getCategories from "../services/RecipeService.ts";

type Category = object

export type RecipesSliceTypes = {
    categories: Category[]
    fetchCategories: () => Promise<void>
}

export const createRecipeSlice: StateCreator<RecipesSliceTypes> = () => ({
    categories: [],
    fetchCategories: async () => {
        getCategories()
    }
})