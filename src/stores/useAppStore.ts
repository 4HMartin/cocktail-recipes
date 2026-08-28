import {create} from "zustand"
import {devtools} from "zustand/middleware";
import {createRecipeSlice} from "./recipeSlice"
import type { RecipesSliceTypes } from "./recipeSlice.ts"

/**
 * @description Multiple stores using Slice Pattern.
 * '...a' contains a copy of the default functions to manipulate the state 'set(), get(), api()'.
 */
export const useAppStore = create<RecipesSliceTypes>()(devtools((...a) => ({
    ...createRecipeSlice(...a),
})));