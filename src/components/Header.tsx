import {type ChangeEvent, useEffect, useMemo, useState} from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import {useAppStore} from "../stores/useAppStore.ts";
import type {SearchFilters} from "../types";

export default function Header(){

    const {pathname} = useLocation();
    const isHome = useMemo(() => pathname === '/', [pathname]);

    const [searchFilters, setSearchFilters] = useState<SearchFilters>({
        ingredient: '',
        category: '',
    });
    const handleChange = (e:ChangeEvent<HTMLInputElement> | ChangeEvent<HTMLSelectElement>) => {
        setSearchFilters({
            ...searchFilters,
            [e.target.name]: e.target.value,
        })
    }

    // From main store useAppStore
    const fetchCategories = useAppStore((state) => state.fetchCategories);
    const categories = useAppStore((state) => state.categories);
    const searchRecipes = useAppStore((state) => state.searchRecipes);
    const showNotification = useAppStore((state) => state.showNotification);

    useEffect(() => {
        fetchCategories();
    },[]);

    const handleSubmit = async (e: { preventDefault: () => void; }) =>{
        e.preventDefault();

        // TODO: validate
        if(Object.values(searchFilters).includes('')){
            showNotification({
                text: 'All fields are mandatory',
                error: true,
            })
            return;
        }

        // Query the recipes
        const success = await searchRecipes(searchFilters);

        if(success) document.getElementById('recipes-title')?.scrollIntoView({behavior: 'smooth'});
    }

    return (
        <header className={isHome ? 'header-bg-image bg-no-repeat bg-cover bg-position-[50%_60%]' : 'bg-slate-800'}>
            <div className="mx-auto container px-5 py-16">
                <div className="flex justify-between items-center">
                    {/* IMAGOTYPE */}
                    <div>
                        <img src="/logo.svg" alt="Imagotype" className="w-32" />
                    </div>
                    {/* NAVBAR */}
                    <nav className='flex gap-4'>
                        <NavLink to="/" className={
                            ({isActive}) => 
                                isActive ? 'text-orange-500 uppercase font-bold' : 'text-white uppercase font-bold'
                        }>
                            Home
                        </NavLink>
                        <NavLink to="/favorites" className={
                            ({isActive}) => 
                                isActive ? 'text-orange-500 uppercase font-bold' : 'text-white uppercase font-bold'
                        }>
                            Favorites
                        </NavLink>
                        <NavLink to="/generate" className={
                            ({isActive}) =>
                                isActive ? 'text-orange-500 uppercase font-bold' : 'text-white uppercase font-bold'
                        }>
                            Generate using AI
                        </NavLink>
                    </nav>
                </div>

                {isHome &&
                    <form
                        onSubmit={handleSubmit}
                        className='md:w-1/2 2xl:w-1/3 bg-orange-400 my-32 p-10 rounded-lg shadow space-y-6'
                    >
                        {/* NAME FIELD */}
                        <div className='space-y-4'>
                            <label htmlFor="ingredient" className='block text-white uppercase font-extrabold text-lg'>
                                Name or Ingredient
                            </label>
                            <input 
                                id="ingredient"
                                name="ingredient"
                                type="text"
                                className='p-3 w-full rounded-lg focus:outline-none bg-white'
                                placeholder='Name or Ingedient. Ex. Vodka, Tequila, Coffee'
                                value={searchFilters.ingredient}
                                onChange={handleChange}
                            />
                        </div>

                        {/* SELECT FIELD */}
                        <div className='space-y-4'>
                            <label htmlFor="category" className='block text-white uppercase font-extrabold text-lg'>
                                Category
                            </label>
                            <select 
                                id="category"
                                name="category"
                                className='p-3 w-full rounded-lg focus:outline-none bg-white'
                                value={searchFilters.category}
                                onChange={handleChange}
                            >
                                <option value="">-- Select a category --</option>
                                {categories &&
                                    categories.drinks?.map((item) => (
                                        <option key={item.strCategory} value={item.strCategory}>
                                            {item.strCategory}
                                        </option>
                                    ))
                                }
                            </select>
                        </div>

                        {/* SUBMIT BUTTON */}
                        <input
                            type="submit"
                            value="Search Recipes"
                            className='cursor-pointer bg-orange-800 hover:bg-orange-900 text-white font-extrabold w-full p-2 rounded-lg uppercase'
                        />
                    </form>
                }
            </div>
        </header>
    )
}