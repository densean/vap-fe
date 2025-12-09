import { api } from "../../utils/ApiHandler";
import { endpoints } from "../../utils/EndPoints";
import type {
	GetPokemonsResponse,
	GetPokemonByIdResponse,
	CreatePokemonRequest,
	CreatePokemonResponse,
	UpdatePokemonRequest,
	UpdatePokemonResponse,
	DeletePokemonResponse,
} from "./types";

export async function getPokemons(): Promise<GetPokemonsResponse> {
	const { data } = await api.get<GetPokemonsResponse>(endpoints.getPokemons());
	return data;
}

export async function getPokemonById(
	id: number
): Promise<GetPokemonByIdResponse> {
	const { data } = await api.get<GetPokemonByIdResponse>(
		endpoints.getPokemonById(id)
	);
	return data;
}

export async function createPokemon(
	payload: CreatePokemonRequest
): Promise<CreatePokemonResponse> {
	const { data } = await api.post<CreatePokemonResponse>(
		endpoints.createPokemon(),
		{
			pokemon: payload,
		}
	);
	return data;
}

export async function updatePokemon(
	id: number,
	payload: UpdatePokemonRequest
): Promise<UpdatePokemonResponse> {
	const { data } = await api.patch<UpdatePokemonResponse>(
		endpoints.updatePokemon(id),
		{
			pokemon: payload,
		}
	);
	return data;
}

export async function deletePokemon(
	id: number
): Promise<DeletePokemonResponse> {
	await api.delete(endpoints.deletePokemon(id));
}
