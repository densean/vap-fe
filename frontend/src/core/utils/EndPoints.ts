export const endpoints = {
	// pokemon endpoints
	getPokemons: () => `/pokemons`,
	getPokemonById: (id: number) => `/pokemons/${id}`,
	createPokemon: () => `/pokemons`,
	updatePokemon: (id: number) => `/pokemons/${id}`,
	deletePokemon: (id: number) => `/pokemons/${id}`,

	// element endpoints
	getElements: () => `/elements`,
	getElementById: (id: number) => `/elements/${id}`,
	createElement: () => `/elements`,
	updateElement: (id: number) => `/elements/${id}`,
	deleteElement: (id: number) => `/elements/${id}`,

	// ability endpoints
	getAbilities: () => `/abilities`,
	getAbilityById: (id: number) => `/abilities/${id}`,
	createAbility: () => `/abilities`,
	updateAbility: (id: number) => `/abilities/${id}`,
	deleteAbility: (id: number) => `/abilities/${id}`,
};
