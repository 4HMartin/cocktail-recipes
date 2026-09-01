import api from '../lib/axios.ts';
import {
    CategoriesAPIResponseSchema,
    DrinksApiResponseSchema,
    RecipeAPIResponseSchema
} from "../utils/recipes-schema.ts";
import type {Drink, SearchFilters} from "../types";

/** GET ALL categories */
export async function getCategories(){
    const url = '/list.php?c=list';
    const { data } = await api(url);
    // ZOD validation
    const result = CategoriesAPIResponseSchema.safeParse(data);

    if(result.success){
        return result.data;
    }
}

/** GET recipes by filters */
export async function getRecipes(filters: SearchFilters){
    const url = `/filter.php?c=${filters.category}&i=${filters.ingredient}`;
    const { data } = await api(url);
    // ZOD validation
    const result = DrinksApiResponseSchema.safeParse(data);

    if(result.success){
        return result.data;
    }
}

/** GET recipe by ID */
export async function getRecipeById(id: Drink["idDrink"]){
    const url = `/lookup.php?i=${id}`;
    const { data } = await api(url);
    // ZOD validation
    const result = RecipeAPIResponseSchema.safeParse(data.drinks[0]);
    if(result.success){
        return result.data;
    }
}