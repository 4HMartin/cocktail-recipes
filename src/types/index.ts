import {CategoriesAPIResponseSchema, DrinksApiResponseSchema, SearchFiltersSchema} from "../utils/recipes-schema.ts";
import {z} from "zod";

export type Categories = z.infer<typeof CategoriesAPIResponseSchema>;
export type SearchFilters = z.infer<typeof SearchFiltersSchema>;
export type Drinks = z.infer<typeof DrinksApiResponseSchema>;
