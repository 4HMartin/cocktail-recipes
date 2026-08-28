import {
    CategoriesAPIResponseSchema,
    SearchFiltersSchema,
    DrinksApiResponseSchema,
    DrinkAPIResponse,
    RecipeAPIResponseSchema
} from "../utils/recipes-schema.ts";
import {z} from "zod";

export type Categories = z.infer<typeof CategoriesAPIResponseSchema>;
export type SearchFilters = z.infer<typeof SearchFiltersSchema>;
export type Drinks = z.infer<typeof DrinksApiResponseSchema>;
export type Drink = z.infer<typeof DrinkAPIResponse>;
export type Recipe = z.infer<typeof RecipeAPIResponseSchema>;
