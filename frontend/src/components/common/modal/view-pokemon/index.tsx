import { useState, useEffect } from "react";
import {
	Dialog,
	DialogTitle,
	DialogContent,
	DialogActions,
	Button,
	TextField,
	FormControl,
	FormLabel,
	Select,
	MenuItem,
	Box,
	Typography,
	IconButton,
} from "@mui/material";
import { Add, Remove } from "@mui/icons-material";
import { useGetElements } from "../../../../core/hooks/useElements";
import {
	useCreateAbility,
	useDeleteAbility,
	useGetAbilities,
} from "../../../../core/hooks/useAbilities";
import {
	useDeletePokemon,
	useUpdatePokemon,
} from "../../../../core/hooks/usePokemon";
import type { Ability } from "../../../../core/services/abilities/types";
import type { Pokemon } from "../../../../core/services/pokemon/types";
import type { BaseElement } from "../../../../core/services/elements/types";

interface PokemonModalProps {
	pokemon: Pokemon;
	open: boolean;
	onClose: () => void;
	onUpdated?: () => void;
}

const PokemonModal = ({
	pokemon,
	open,
	onClose,
	onUpdated,
}: PokemonModalProps) => {
	const { data: elements } = useGetElements();
	const { data: abilities } = useGetAbilities();

	const [isEditing, setIsEditing] = useState(false);
	const [name, setName] = useState(pokemon.name);
	const [hp, setHp] = useState(pokemon.hp);
	const [imageUrl, setImageUrl] = useState(pokemon.image_url);
	const [elementId, setElementId] = useState(pokemon.element?.id || 0);
	const [selectedAbilities, setSelectedAbilities] = useState<Ability[]>(
		pokemon.abilities || []
	);
	const [abilitiesToDelete, setAbilitiesToDelete] = useState<Ability[]>([]);

	const { mutateAsync: createAbility } = useCreateAbility();

	useEffect(() => {
		setName(pokemon.name);
		setHp(pokemon.hp);
		setImageUrl(pokemon.image_url);
		setElementId(pokemon.element?.id || 0);
		setSelectedAbilities(pokemon.abilities || []);
		setIsEditing(false);
	}, [pokemon]);

	const { mutate: updatePokemon, isPending: isUpdating } = useUpdatePokemon(
		pokemon.id
	);
	const { mutate: deletePokemon, isPending: isDeleting } = useDeletePokemon();

	const { mutate: deleteAbility } = useDeleteAbility();

	const handleUpdate = () => {
		updatePokemon(
			{
				name,
				hp,
				image_url: imageUrl,
				element_id: elementId,
			},
			{
				onSuccess: async (updatedPokemon) => {
					await Promise.all(
						abilitiesToDelete.map((ab) => deleteAbility(ab.id))
					);
					setAbilitiesToDelete([]);

					await Promise.all(
						selectedAbilities.map((ab) =>
							createAbility({
								name: ab.name,
								description: ab.description,
								power: Number(ab.power || 0),
								pokemon_id: updatedPokemon.id,
							})
						)
					);

					onUpdated?.();
					setIsEditing(false);
				},
			}
		);
	};

	const handleDelete = () => {
		deletePokemon(pokemon.id, {
			onSuccess: () => onClose(),
		});
	};

	const handleAddAbilityDropdown = () => {
		setSelectedAbilities([
			...selectedAbilities,
			{ id: 0, name: "", description: "", power: 0, pokemon_id: pokemon.id },
		]);
	};

	const handleAbilityChange = (idx: number, abilityId: number) => {
		const newAbilities = [...selectedAbilities];
		const selected = abilities?.find((ab) => ab.id === abilityId);
		if (selected) {
			newAbilities[idx] = selected;
		}
		setSelectedAbilities(newAbilities);
	};

	const handleRemoveAbilityDropdown = (idx: number) => {
		const newAbilities = [...selectedAbilities];
		const [removed] = newAbilities.splice(idx, 1);
		if (removed.id) {
			setAbilitiesToDelete([...abilitiesToDelete, removed]);
		}

		setSelectedAbilities(newAbilities);
	};

	return (
		<Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
			<DialogTitle
				sx={{
					background: `linear-gradient(to right, ${pokemon?.element?.color}, #ccc)`,
				}}
			>
				<Box display="flex" alignItems="start" gap={2}>
					<img
						src={imageUrl}
						alt={name}
						className="w-24 h-24 object-contain border-2 bg-white/50 border-[#FFE358] rounded"
					/>
					<Box display="flex" flexDirection="column" gap={0}>
						<h5>{name}</h5>
						<p style={{ fontSize: "12px" }}>Pokemon no. 000{pokemon.id}</p>
						{pokemon.element && (
							<Box display="flex" alignItems="center" gap={1} mt={0.5}>
								<img
									src={`/images/types/${pokemon.element.name.toLowerCase()}.png`}
									alt={pokemon.element.name}
									className="w-4 h-4"
								/>
								<p style={{ fontSize: "14px" }}>
									{pokemon.element.name} Type Pokemon
								</p>
							</Box>
						)}
					</Box>
				</Box>
			</DialogTitle>

			<DialogContent className="space-y-4 mt-2">
				<Box display="flex" gap={4} flexWrap="wrap">
					<div className="flex-1 space-y-3">
						<div>
							<FormControl fullWidth>
								<FormLabel>Name</FormLabel>
								<TextField
									size="small"
									value={name}
									onChange={(e) => setName(e.target.value)}
									disabled={!isEditing}
								/>
							</FormControl>
						</div>

						<div>
							<FormControl fullWidth>
								<FormLabel>HP</FormLabel>
								<TextField
									size="small"
									type="number"
									value={hp}
									onChange={(e) => setHp(Number(e.target.value))}
									disabled={!isEditing}
								/>
							</FormControl>
						</div>

						<div>
							<FormControl fullWidth>
								<FormLabel>Image URL</FormLabel>
								<TextField
									size="small"
									value={imageUrl}
									onChange={(e) => setImageUrl(e.target.value)}
									disabled={!isEditing}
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
									disabled={!isEditing}
								>
									{elements?.map((el: BaseElement) => (
										<MenuItem key={el.id} value={el.id}>
											{el.name}
										</MenuItem>
									))}
								</Select>
							</FormControl>
						</div>
					</div>

					<div className="flex-1 space-y-2">
						<Typography variant="subtitle1">Abilities</Typography>
						<div className="space-y-2">
							{selectedAbilities.map((abId, idx) => (
								<Box
									key={idx}
									display="flex"
									gap={1}
									alignItems="center"
									className="py-2"
								>
									<FormControl fullWidth>
										<Select
											size="small"
											value={abId.id}
											onChange={(e) =>
												handleAbilityChange(idx, Number(e.target.value))
											}
											disabled={!isEditing}
										>
											{abilities
												?.filter(
													(ab: Ability) =>
														ab.pokemon_id !== pokemon.id || ab.id === abId.id
												)
												.map((ab: Ability) => (
													<MenuItem key={ab.id} value={ab.id}>
														{ab.name} ({ab.power})
													</MenuItem>
												))}
										</Select>
									</FormControl>
									{isEditing && (
										<IconButton
											onClick={() => handleRemoveAbilityDropdown(idx)}
										>
											<Remove />
										</IconButton>
									)}
								</Box>
							))}
							{isEditing && (
								<Button
									startIcon={<Add />}
									variant="outlined"
									onClick={handleAddAbilityDropdown}
								>
									Add Ability
								</Button>
							)}
						</div>
					</div>
				</Box>
			</DialogContent>

			<DialogActions>
				<Box
					display="flex"
					flexDirection={{ xs: "column-reverse", md: "row" }}
					justifyContent={{ md: "space-between" }}
					alignItems={{ md: "center" }}
					width="100%"
					gap={{ xs: 2, md: 0 }}
				>
					<Button
						variant="contained"
						color="primary"
						size="small"
						onClick={onClose}
						disabled={isUpdating || isDeleting}
						fullWidth
						sx={{
							width: { md: "auto" },
							order: { xs: 2, md: 1 },
						}}
					>
						Close
					</Button>

					<Box
						display="flex"
						gap={2}
						justifyContent={{ xs: "flex-start", md: "flex-end" }}
						sx={{
							order: { xs: 1, md: 2 },
							width: { xs: "100%", md: "auto" },
						}}
					>
						{!isEditing && (
							<Button
								variant="outlined"
								color="primary"
								onClick={() => setIsEditing(true)}
								size="small"
								fullWidth
								sx={{ width: { md: "auto" } }}
							>
								Update
							</Button>
						)}

						{isEditing && (
							<Button
								variant="outlined"
								color="primary"
								onClick={handleUpdate}
								disabled={isUpdating}
								size="small"
								fullWidth
								sx={{ width: { md: "auto" } }}
							>
								{isUpdating ? "Updating..." : "Save Changes"}
							</Button>
						)}

						<Button
							variant="outlined"
							color="error"
							onClick={handleDelete}
							disabled={isDeleting}
							size="small"
							fullWidth
							sx={{ width: { md: "auto" } }}
						>
							Delete
						</Button>
					</Box>
				</Box>
			</DialogActions>
		</Dialog>
	);
};

export default PokemonModal;
