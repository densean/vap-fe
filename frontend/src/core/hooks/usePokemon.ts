import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
	createPokemon,
	deletePokemon,
	getPokemonById,
	getPokemons,
	updatePokemon,
} from "../services/pokemon/service";
import type {
	CreatePokemonRequest,
	UpdatePokemonRequest,
} from "../services/pokemon/types";
import { toast } from "react-toastify";

export const useGetPokemons = () => {
	return useQuery({
		queryKey: ["pokemons"],
		queryFn: async () => {
			const response = await getPokemons();
			return response;
		},
	});
};

export const usePokemon = (id: number, enabled: boolean) => {
	return useQuery({
		queryKey: ["selected-pokemon", id],
		queryFn: async () => {
			const response = await getPokemonById(id);
			return response;
		},
		enabled: enabled,
	});
};

export const useCreatePokemon = () => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (payload: CreatePokemonRequest) => createPokemon(payload),
		onSuccess: (response) => {
			if (response) {
				toast.success("Pokemon created successfully!");
				queryClient.invalidateQueries({ queryKey: ["pokemons"] });
			}
		},
		onError: (error: any) => {
			let message = "Failed to create pokemon.";

			if (error.response?.status === 422) {
				const errors = error.response.data;
				message = Object.values(errors).flat().join(", ");
			}

			toast.error(message);
		},
	});
};

export const useUpdatePokemon = (id: number) => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (payload: UpdatePokemonRequest) => updatePokemon(id, payload),
		onSuccess: () => {
			toast.success("Pokemon updated successfully!");
			queryClient.invalidateQueries({ queryKey: ["pokemons"] });
			queryClient.invalidateQueries({ queryKey: ["selected-pokemon", id] });
		},
		onError: (error: any) => {
			let message = "Failed to update pokemon.";
			if (error.response?.status === 422) {
				const errors = error.response.data;
				message = Object.values(errors).flat().join(", ");
			}
			toast.error(message);
		},
	});
};

export const useDeletePokemon = () => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (id: number) => deletePokemon(id),
		onSuccess: () => {
			toast.success("Pokemon deleted successfully!");
			queryClient.invalidateQueries({ queryKey: ["pokemons"] });
		},
		onError: () => {
			toast.error("Failed to delete pokemon.");
		},
	});
};
