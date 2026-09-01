import {useAppStore} from "../stores/useAppStore.ts";
import DrinkCard from "../components/DrinkCard.tsx";
import {useMemo} from "react";

export default function Favorites(){

    const favorites = useAppStore((state) => state.favorites);
    const hasFavorites = useMemo(() => favorites.length > 0, [favorites]);

    return (
        <>
            <h1 className="text-6xl font-extrabold uppercase">Favorites</h1>

            {hasFavorites ? (
                <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-4 my-10 gap-10">
                    {favorites.map( drink =>
                        <DrinkCard key={drink.idDrink} drink={drink} />
                    )}
                </div>
            ) : (
                <p className="my-10 text-center text-2xl">
                    Your favorites drinks will be displayed here.
                </p>
            )}
        </>
    )
}