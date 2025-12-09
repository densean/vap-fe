import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
	getAbilities,
	getAbilityById,
	createAbility,
	updateAbility,
	deleteAbility,
} from "../services/abilities/service";
import type {
	CreateAbilityRequest,
	UpdateAbilityRequest,
} from "../services/abilities/types";
import { toast } from "react-toastify";

export const useGetAbilities = () => {
	return useQuery({
		queryKey: ["abilities"],
		queryFn: getAbilities,
	});
};

export const useAbility = (id: number, enabled: boolean) => {
	return useQuery({
		queryKey: ["selected-ability", id],
		queryFn: () => getAbilityById(id),
		enabled: enabled,
	});
};

export const useCreateAbility = () => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (payload: CreateAbilityRequest) => createAbility(payload),
		onSuccess: () => {
			toast.success("Ability created successfully!");
			queryClient.invalidateQueries({ queryKey: ["abilities"] });
			queryClient.invalidateQueries({ queryKey: ["pokemons"] });
		},
		onError: (error: any) => {
			let message = "Failed to create ability.";
			if (error.response?.status === 422) {
				const errors = error.response.data;
				message = Object.values(errors).flat().join(", ");
			}
			toast.error(message);
		},
	});
};

export const useUpdateAbility = (id: number) => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (payload: UpdateAbilityRequest) => updateAbility(id, payload),
		onSuccess: () => {
			toast.success("Ability updated successfully!");
			queryClient.invalidateQueries({ queryKey: ["abilities"] });
			queryClient.invalidateQueries({ queryKey: ["selected-ability", id] });
			queryClient.invalidateQueries({ queryKey: ["pokemons"] });
		},
		onError: (error: any) => {
			let message = "Failed to update ability.";
			if (error.response?.status === 422) {
				const errors = error.response.data;
				message = Object.values(errors).flat().join(", ");
			}
			toast.error(message);
		},
	});
};

export const useDeleteAbility = () => {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (id: number) => deleteAbility(id),
		onSuccess: () => {
			toast.success("Ability deleted successfully!");
			queryClient.invalidateQueries({ queryKey: ["abilities"] });
			queryClient.invalidateQueries({ queryKey: ["pokemons"] });
		},
		onError: () => {
			toast.error("Failed to delete ability.");
		},
	});
};
