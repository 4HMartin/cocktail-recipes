import {create} from "zustand"
import {devtools} from "zustand/middleware";
import {type RecipesSliceTypes, createRecipeSlice} from "./recipeSlice.ts";
import {type FavoritesSliceType, createFavoritesSlice} from "./favoritesSlice.ts";
import {type NotificationSliceType, createNotificationSlice} from "./notificationSlice.ts";
import {type AISlice, createAISlice} from "./aiSlice.ts";

/**
 * @description Multiple stores using Slice Pattern.
 * '...a' contains a copy of the default functions to manipulate the state 'set(), get(), api()'.
 */
export const useAppStore = create<RecipesSliceTypes & FavoritesSliceType & NotificationSliceType & AISlice>()(
    devtools((...a) => ({
        ...createRecipeSlice(...a),
        ...createFavoritesSlice(...a),
        ...createNotificationSlice(...a),
        ...createAISlice(...a),
    }))
);