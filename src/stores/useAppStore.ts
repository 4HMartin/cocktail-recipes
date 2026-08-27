import {create} from "zustand"
import {createRecipeSlice} from "./recipeSlice"
import type { RecipesSliceTypes } from "./recipeSlice.ts"

/**
 * @description Multiple stores using Slice Pattern.
 * '...a' contains a copy of the default functions to manipulate the state 'set(), get(), api()'.
 */
export const useAppStore = create<RecipesSliceTypes>((...a) => ({
    ...createRecipeSlice(...a),
}))