import type { Ability } from "../abilities/types";
import type { BaseElement } from "../elements/types";

export interface Pokemon {
	id: number;
	name: string;
	image_url: string;
	hp: number;
	element_id: number;
	element?: BaseElement;
	abilities?: Ability[];
}

export type GetPokemonsResponse = Pokemon[];
export type GetPokemonByIdResponse = Pokemon;
export type CreatePokemonRequest = Omit<
	Pokemon,
	"id" | "abilities" | "element"
> & {
	element_id: number;
};
export type UpdatePokemonRequest = Partial<
	Omit<Pokemon, "id" | "abilities" | "element">
> & {
	element_id?: number;
};
export interface CreatePokemonResponse extends Pokemon {}
export interface UpdatePokemonResponse extends Pokemon {}

export type DeletePokemonResponse = void;
