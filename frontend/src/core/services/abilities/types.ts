export interface Ability {
	id: number;
	name: string;
	description: string;
	power: number;
	pokemon_id: number;
}

export type GetAbilitiesResponse = Ability[];
export type GetAbilityByIdResponse = Ability;

export type CreateAbilityRequest = Omit<Ability, "id">;
export type CreateAbilityResponse = Ability;

export type UpdateAbilityRequest = Partial<Omit<Ability, "id">>;
export type UpdateAbilityResponse = Ability;

export type DeleteAbilityResponse = void;
