import {CategoriesAPIResponseSchema, SearchFiltersSchema} from "../utils/recipes-schema.ts";
import {z} from "zod";

export type Categories = z.infer<typeof CategoriesAPIResponseSchema>;
export type SearchFilters = z.infer<typeof SearchFiltersSchema>;
