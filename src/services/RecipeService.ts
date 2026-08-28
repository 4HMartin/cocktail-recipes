import axios from 'axios';
import {
    CategoriesAPIResponseSchema,
    DrinksApiResponseSchema,
    RecipeAPIResponseSchema
} from "../utils/recipes-schema.ts";
import type {Drink, SearchFilters} from "../types";

/** GET ALL categories */
export async function getCategories(){
    const url = 'https://www.thecocktaildb.com/api/json/v1/1/list.php?c=list';
    const { data } = await axios.get(url);
    const result = CategoriesAPIResponseSchema.safeParse(data);

    if(result.success){
        return result.data;
    }
}

/** GET recipes by filters */
export async function getRecipes(filters: SearchFilters){
    const url = `https://www.thecocktaildb.com/api/json/v1/1/filter.php?c=${filters.category}&i=${filters.ingredient}`;
    const { data } = await axios.get(url);
    const result = DrinksApiResponseSchema.safeParse(data);

    if(result.success){
        return result.data;
    }
}

/** GET recipe by ID */
export async function getRecipeById(id: Drink["idDrink"]){
    const url = `https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${id}`;
    const { data } = await axios.get(url);
    const result = RecipeAPIResponseSchema.safeParse(data.drinks[0]);
    if(result.success){
        return result.data;
    }
}