import {CategoriesAPIResponseSchema} from "../utils/recipes-schema.ts";
import {z} from "zod";

export type Categories = z.infer<typeof CategoriesAPIResponseSchema>;
