import { useMemo } from "react";
import { useGetPokemons } from "./usePokemon";
import { useGetElements } from "./useElements";
import { useGetAbilities } from "./useAbilities";

export const usePokemonsDetailed = () => {
	const { data: pokemons } = useGetPokemons();
	const { data: elements } = useGetElements();
	const { data: abilities } = useGetAbilities();

	return useMemo(() => {
		if (!pokemons || !elements || !abilities) return [];

		return pokemons.map((p) => {
			const element = elements.find((e) => e.id === p.element_id);
			const pokemonAbilities = abilities.filter((a) => a.pokemon_id === p.id);

			return {
				...p,
				element: element || { id: 0, name: "Unknown", color: "#000" },
				abilities: pokemonAbilities,
			};
		});
	}, [pokemons, elements, abilities]);
};
