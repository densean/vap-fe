import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
	getElements,
	getElementById,
	createElement,
	updateElement,
	deleteElement,
} from "../services/elements/service";
import type {
	CreateElementRequest,
	UpdateElementRequest,
} from "../services/elements/types";
import { toast } from "react-toastify";

export const useGetElements = () => {
	return useQuery({
		queryKey: ["elements"],
		queryFn: getElements,
	});
};

export const useElement = (id: number, enabled: boolean) => {
	return useQuery({
		queryKey: ["selected-element", id],
		queryFn: () => getElementById(id),
		enabled: enabled,
	});
};

export const useCreateElement = () => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (payload: CreateElementRequest) => createElement(payload),
		onSuccess: () => {
			toast.success("Element created successfully!");
			queryClient.invalidateQueries({ queryKey: ["elements"] });
		},
		onError: (error: any) => {
			let message = "Failed to create element.";
			if (error.response?.status === 422) {
				const errors = error.response.data;
				message = Object.values(errors).flat().join(", ");
			}
			toast.error(message);
		},
	});
};

export const useUpdateElement = (id: number) => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (payload: UpdateElementRequest) => updateElement(id, payload),
		onSuccess: () => {
			toast.success("Element updated successfully!");
			queryClient.invalidateQueries({ queryKey: ["elements"] });
			queryClient.invalidateQueries({ queryKey: ["selected-element", id] });
		},
		onError: (error: any) => {
			let message = "Failed to update element.";
			if (error.response?.status === 422) {
				const errors = error.response.data;
				message = Object.values(errors).flat().join(", ");
			}
			toast.error(message);
		},
	});
};

export const useDeleteElement = () => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (id: number) => deleteElement(id),
		onSuccess: (data, id) => {
			queryClient.invalidateQueries({ queryKey: ["elements"] });

			setTimeout(() => {
				const elements = queryClient.getQueryData<any[]>(["elements"]);
				const stillExists = elements?.some((el) => el.id === id);

				if (stillExists) {
					toast.error("Cannot delete element because it is used by Pokémon.");
				} else {
					toast.success("Element deleted successfully!");
				}
			}, 200);
		},
		onError: () => {
			toast.error("Failed to delete element.");
		},
	});
};
