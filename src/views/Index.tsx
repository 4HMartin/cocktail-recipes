import {useAppStore} from "../stores/useAppStore.ts";
import {useMemo} from "react";
import DrinkCard from "../components/DrinkCard.tsx";

export default function Index(){

    const drinks = useAppStore((state) => state.drinks);

    const hasDrinks = useMemo(() => drinks.drinks.length, [drinks]);

    return (
        <>
            <h1 id="recipes-title" className="text-6xl font-extrabold">Recipes</h1>

            {hasDrinks ? (
                <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-4 my-10 gap-8">
                    {drinks.drinks.map((drink) => (
                        <DrinkCard
                            key={drink.idDrink}
                            drink={drink}
                        />
                    ))}
                </div>
            ) : (
                <p className="text-center font-bold text-lg">The search result will be displayed here.</p>
            )}
        </>
    )
}