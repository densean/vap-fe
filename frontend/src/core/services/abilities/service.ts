import { api } from "../../utils/ApiHandler";
import { endpoints } from "../../utils/EndPoints";
import type {
	GetAbilitiesResponse,
	GetAbilityByIdResponse,
	CreateAbilityRequest,
	CreateAbilityResponse,
	UpdateAbilityRequest,
	UpdateAbilityResponse,
	DeleteAbilityResponse,
} from "./types";

export async function getAbilities(): Promise<GetAbilitiesResponse> {
	const { data } = await api.get<GetAbilitiesResponse>(
		endpoints.getAbilities()
	);
	return data;
}

export async function getAbilityById(
	id: number
): Promise<GetAbilityByIdResponse> {
	const { data } = await api.get<GetAbilityByIdResponse>(
		endpoints.getAbilityById(id)
	);
	return data;
}

export async function createAbility(
	payload: CreateAbilityRequest
): Promise<CreateAbilityResponse> {
	const { data } = await api.post<CreateAbilityResponse>(
		endpoints.createAbility(),
		{
			ability: payload,
		}
	);
	return data;
}

export async function updateAbility(
	id: number,
	payload: UpdateAbilityRequest
): Promise<UpdateAbilityResponse> {
	const { data } = await api.patch<UpdateAbilityResponse>(
		endpoints.updateAbility(id),
		{
			ability: payload,
		}
	);
	return data;
}

export async function deleteAbility(
	id: number
): Promise<DeleteAbilityResponse> {
	await api.delete(endpoints.deleteAbility(id));
}
