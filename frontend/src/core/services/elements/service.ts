import { api } from "../../utils/ApiHandler";
import { endpoints } from "../../utils/EndPoints";
import type {
	GetElementsResponse,
	GetElementByIdResponse,
	CreateElementRequest,
	CreateElementResponse,
	UpdateElementRequest,
	UpdateElementResponse,
	DeleteElementResponse,
} from "./types";

export async function getElements(): Promise<GetElementsResponse> {
	const { data } = await api.get<GetElementsResponse>(endpoints.getElements());
	return data;
}

export async function getElementById(
	id: number
): Promise<GetElementByIdResponse> {
	const { data } = await api.get<GetElementByIdResponse>(
		endpoints.getElementById(id)
	);
	return data;
}

export async function createElement(
	payload: CreateElementRequest
): Promise<CreateElementResponse> {
	const { data } = await api.post<CreateElementResponse>(
		endpoints.createElement(),
		{
			element: payload,
		}
	);
	return data;
}

export async function updateElement(
	id: number,
	payload: UpdateElementRequest
): Promise<UpdateElementResponse> {
	const { data } = await api.patch<UpdateElementResponse>(
		endpoints.updateElement(id),
		{
			element: payload,
		}
	);
	return data;
}

export async function deleteElement(
	id: number
): Promise<DeleteElementResponse> {
	await api.delete(endpoints.deleteElement(id));
}
