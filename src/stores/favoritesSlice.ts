import type { StateCreator } from "zustand";
import type {Recipe} from "../types";

export type FavoritesSliceType = {
    favorites: Recipe[];
    handleClickFavorite: (recipe: Recipe) => void;
    favoriteExists: (id: Recipe['idDrink']) => boolean;
    loadFromStorage: () => void;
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
            }));
            // createRecipesSlice(set, get, api).closeModal();

            // Add/Update localStorage with favorites
            localStorage.setItem('favorites', JSON.stringify(get().favorites));
        }
    },
    favoriteExists: (id) => {
        return get().favorites.some(favorite => favorite.idDrink === id);
    },
    loadFromStorage: () => {
        const storedFavorites = localStorage.getItem('favorites');
        if(storedFavorites !== null) {
            set({
                favorites: JSON.parse(storedFavorites)
            })
        }
    }
})