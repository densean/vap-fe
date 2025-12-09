import { useState } from "react";
import {
	Dialog,
	DialogTitle,
	DialogContent,
	DialogActions,
	TextField,
	Button,
	FormControl,
	Select,
	MenuItem,
	IconButton,
	FormLabel,
} from "@mui/material";
import { Add, Remove } from "@mui/icons-material";
import type { CreatePokemonResponse } from "../../../../core/services/pokemon/types";
import { useCreatePokemon } from "../../../../core/hooks/usePokemon";
import { useCreateAbility } from "../../../../core/hooks/useAbilities";
import { useGetElements } from "../../../../core/hooks/useElements";

interface CreatePokemonModalProps {
	open: boolean;
	onClose: () => void;
}

const CreatePokemonModal = ({ open, onClose }: CreatePokemonModalProps) => {
	const [name, setName] = useState("");
	const [hp, setHp] = useState<string>("0");
	const [imageUrl, setImageUrl] = useState("");
	const [elementId, setElementId] = useState<number>(0);

	const [abilities, setAbilities] = useState<
		{ name: string; description: string; power: string }[]
	>([]);

	const { mutate: createPokemonMutation, isPending: isCreatingPokemon } =
		useCreatePokemon();
	const { mutateAsync: createAbility } = useCreateAbility();
	const { data: elements, isLoading } = useGetElements();

	const handleAddAbility = () => {
		setAbilities([...abilities, { name: "", description: "", power: "0" }]);
	};

	const handleRemoveAbility = (index: number) => {
		const updated = [...abilities];
		updated.splice(index, 1);
		setAbilities(updated);
	};

	const handleAbilityChange = (index: number, field: string, value: any) => {
		const updated = [...abilities];
		(updated[index] as any)[field] = value;
		setAbilities(updated);
	};

	const handleSubmit = () => {
		if (!name || !hp || !elementId) return;

		createPokemonMutation(
			{ name, hp: Number(hp), image_url: imageUrl, element_id: elementId },
			{
				onSuccess: async (newPokemon: CreatePokemonResponse) => {
					for (const ab of abilities) {
						if (ab.name) {
							await createAbility({
								...ab,
								power: Number(ab.power || 0),
								pokemon_id: newPokemon.id,
							});
						}
					}

					setName("");
					setHp("0");
					setImageUrl("");
					setElementId(0);
					setAbilities([]);

					onClose();
				},
			}
		);
	};

	if (isLoading || !elements) return;

	return (
		<Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
			<DialogTitle
				sx={{
					background: "linear-gradient(90deg, #AEE58A, #48CC9B, #AEE58A)",
					fontSize: "24px",
					fontWeight: 700,
					color: "#fff",
				}}
			>
				Add New Pokemon
			</DialogTitle>
			<DialogContent className="space-y-2 mt-2">
				<div>
					<FormControl fullWidth>
						<FormLabel>Name</FormLabel>
						<TextField
							size="small"
							fullWidth
							value={name}
							onChange={(e) => setName(e.target.value)}
						/>
					</FormControl>
				</div>

				<div>
					<FormControl fullWidth>
						<FormLabel>HP</FormLabel>
						<TextField
							size="small"
							type="number"
							fullWidth
							value={hp}
							onChange={(e) => setHp(e.target.value.replace(/^0+/, ""))}
						/>
					</FormControl>
				</div>

				<div>
					<FormControl fullWidth>
						<FormLabel>Image URL</FormLabel>
						<TextField
							placeholder="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/{number}.png"
							size="small"
							fullWidth
							value={imageUrl}
							onChange={(e) => setImageUrl(e.target.value)}
						/>
					</FormControl>
				</div>

				<div>
					<FormControl fullWidth>
						<FormLabel>Element</FormLabel>
						<Select
							size="small"
							value={elementId}
							onChange={(e) => setElementId(Number(e.target.value))}
						>
							{elements.map((el) => (
								<MenuItem key={el.id} value={el.id}>
									{el.name}
								</MenuItem>
							))}
						</Select>
					</FormControl>
				</div>

				{/* Abilities */}
				<div className="flex justify-between items-center mt-2 mb-1">
					<span className="font-medium">Abilities</span>
					<Button startIcon={<Add />} size="small" onClick={handleAddAbility}>
						Add Ability
					</Button>
				</div>

				{abilities.map((ab, idx) => (
					<div key={idx} className="grid grid-cols-12 gap-2 items-center mb-2">
						<FormControl className="col-span-4">
							<FormLabel>Name</FormLabel>
							<TextField
								size="small"
								fullWidth
								value={ab.name}
								onChange={(e) =>
									handleAbilityChange(idx, "name", e.target.value)
								}
							/>
						</FormControl>
						<FormControl className="col-span-5">
							<FormLabel>Description</FormLabel>
							<TextField
								size="small"
								fullWidth
								value={ab.description}
								onChange={(e) =>
									handleAbilityChange(idx, "description", e.target.value)
								}
							/>
						</FormControl>
						<FormControl className="col-span-2">
							<FormLabel>Power</FormLabel>
							<TextField
								size="small"
								type="number"
								fullWidth
								value={ab.power}
								onChange={(e) =>
									handleAbilityChange(
										idx,
										"power",
										e.target.value.replace(/^0+/, "")
									)
								}
							/>
						</FormControl>
						<IconButton
							onClick={() => handleRemoveAbility(idx)}
							sx={{
								marginTop: "16px",
							}}
						>
							<Remove />
						</IconButton>
					</div>
				))}
			</DialogContent>
			<DialogActions className="justify-end gap-2 px-4 py-3">
				<Button onClick={onClose} disabled={isCreatingPokemon}>
					Cancel
				</Button>
				<Button
					onClick={handleSubmit}
					variant="contained"
					color="primary"
					disabled={isCreatingPokemon}
				>
					{isCreatingPokemon ? "Creating..." : "Add Pokémon"}
				</Button>
			</DialogActions>
		</Dialog>
	);
};

export default CreatePokemonModal;
