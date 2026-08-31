import type { StateCreator } from "zustand";
import type {Recipe} from "../types";
import {createNotificationSlice, type NotificationSliceType} from "./notificationSlice.ts";

export type FavoritesSliceType = {
    favorites: Recipe[];
    handleClickFavorite: (recipe: Recipe) => void;
    favoriteExists: (id: Recipe['idDrink']) => boolean;
    loadFromStorage: () => void;
}

/**
 * @description Favorites Slice handles the logic related to favorites list.
 * To be able to connect with other Slice we must specify the types we'll use into StateCreator:
 * - StateCreator param 1: Types of all Slices used concatenate via "&".
 * - StateCreator param 2: Empty array (additional properties).
 * - StateCreator param 3: Empty array (additional properties).
 * - StateCreator param 4: The type of the actual Slice in this file.
 * @param set
 * @param get
 * @param api
 */
export const createFavoritesSlice: StateCreator<FavoritesSliceType & NotificationSliceType, [], [], FavoritesSliceType> =
    (set, get, api) => ({
        favorites: [],
        handleClickFavorite: (recipe) => {
            if(get().favorites.some(favorite => favorite.idDrink === recipe.idDrink)) {

                // Remove the recipe from the state.favorites
                set((state) => ({
                    favorites: state.favorites.filter(favorite => favorite.idDrink !== recipe.idDrink),
                }))

                // Show notification via callback from createNotificationSlice
                createNotificationSlice(set, get, api).showNotification({
                    text: 'Deleted from Favorites',
                    error: false
                })

            } else {
                // Add the recipe to the state.favorites
                set((state) => ({
                    favorites: [...state.favorites, recipe]
                }));
                // createRecipesSlice(set, get, api).closeModal();

                // Show notification via callback from createNotificationSlice
                createNotificationSlice(set, get, api).showNotification({
                    text: 'Added to Favorites',
                    error: false
                });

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