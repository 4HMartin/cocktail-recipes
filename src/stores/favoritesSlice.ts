import type { StateCreator } from "zustand";
import type {Recipe} from "../types";

export type FavoritesSliceType = {
    favorites: Recipe[];
    handleClickFavorite: (recipe: Recipe) => void;
}

export const createFavoritesSlice: StateCreator<FavoritesSliceType> = (set, get) => ({
    favorites: [],
    handleClickFavorite: (recipe) => {
        if(get().favorites.some(favorite => favorite.idDrink === recipe.idDrink)) {

            // Remove the recipe from the state.favorites
            set((state) => ({
                favorites: state.favorites.filter(favorite => favorite.idDrink !== recipe.idDrink),
            }))

        } else {
            // Add the recipe to the state.favorites
            set((state) => ({
                favorites: [...state.favorites, recipe]
            }))
        }
    }
})