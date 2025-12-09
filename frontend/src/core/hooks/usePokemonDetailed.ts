import { useMemo } from "react";
import { usePokemon } from "./usePokemon";
import { useGetElements } from "./useElements";
import { useGetAbilities } from "./useAbilities";

export const usePokemonDetailed = (id: number) => {
	const { data: pokemon } = usePokemon(id, id > 0);
	const { data: elements } = useGetElements();
	const { data: abilities } = useGetAbilities();

	return useMemo(() => {
		if (!pokemon || !elements || !abilities) return null;

		const element = elements.find((e) => e.id === pokemon.element_id) || {
			id: 0,
			name: "Unknown",
			color: "#000",
		};

		const pokemonAbilities = abilities.filter(
			(a) => a.pokemon_id === pokemon.id
		);

		return {
			...pokemon,
			element,
			abilities: pokemonAbilities,
		};
	}, [pokemon, elements, abilities]);
};
