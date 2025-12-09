export interface BaseElement {
	id: number;
	name: string;
	color: string;
}

export type GetElementsResponse = BaseElement[];
export type GetElementByIdResponse = BaseElement;

export type CreateElementRequest = Omit<BaseElement, "id">;
export type CreateElementResponse = BaseElement;

export type UpdateElementRequest = Partial<Omit<BaseElement, "id">>;
export type UpdateElementResponse = BaseElement;

export type DeleteElementResponse = void;
