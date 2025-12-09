import { useState } from "react";
import {
	Dialog,
	DialogTitle,
	DialogContent,
	DialogActions,
	TextField,
	FormLabel,
	Button,
	Select,
	MenuItem,
	IconButton,
} from "@mui/material";
import {
	useGetAbilities,
	useCreateAbility,
	useUpdateAbility,
	useDeleteAbility,
} from "../../../../core/hooks/useAbilities";
import {
	AddCircleOutline,
	ChevronLeft,
	ChevronRight,
	Delete,
	DeleteOutline,
	Edit,
	EditNoteOutlined,
	Save,
} from "@mui/icons-material";
import { useGetPokemons } from "../../../../core/hooks/usePokemon";

interface AbilityAdminModalProps {
	open: boolean;
	onClose: () => void;
}

const AbilityAdminModal = ({ open, onClose }: AbilityAdminModalProps) => {
	const { data: abilities, isLoading } = useGetAbilities();
	const { mutate: createMutation } = useCreateAbility();
	const firstAbilityId = abilities?.[0]?.id ?? 0;
	const { mutate: updateMutation } = useUpdateAbility(firstAbilityId);
	const { mutate: deleteMutation } = useDeleteAbility();
	const { data: pokemons } = useGetPokemons();
	const [mode, setMode] = useState<"add" | "update" | "delete">("add");
	const [page, setPage] = useState(1);
	const pageSize = 5;
	const totalPages = Math.ceil(abilities?.length ?? 1 / pageSize);

	const paginatedAbilities = abilities?.slice(
		(page - 1) * pageSize,
		page * pageSize
	);
	const [newAbility, setNewAbility] = useState({
		name: "",
		description: "",
		power: "0",
		pokemon_id: 0,
	});

	const [editingId, setEditingId] = useState<number | null>(null);
	const [editedAbility, setEditedAbility] = useState<any>({});

	if (isLoading || !abilities) {
		return;
	}

	const handleCreate = () => {
		createMutation({ ...newAbility, power: Number(newAbility.power) });
		setNewAbility({ name: "", description: "", power: "0", pokemon_id: 0 });
	};

	const handleUpdate = (id: number) => {
		updateMutation({ ...editedAbility, id });
		setEditingId(null);
	};

	const handleDelete = (id: number) => {
		deleteMutation(id);
	};

	return (
		<Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
			<DialogTitle
				sx={{
					background: "linear-gradient(90deg,  #5D8FE0, #3B82F6, #1254BF)",
					color: "#fff",
					fontWeight: "bold",
					fontSize: "1.5rem",
					display: "flex",
					flexDirection: { xs: "column", md: "row" },
					justifyContent: "space-between",
					alignItems: { xs: "flex-start", md: "center" },
					gap: 1,
					paddingY: 2,
					paddingX: 3,
				}}
			>
				<span>Abilities Admin</span>

				<div
					style={{
						display: "flex",
						gap: "0.5rem",
						marginTop: "0.5rem",
						flexWrap: "wrap",
					}}
				>
					<button
						onClick={() => setMode("add")}
						style={{
							width: 36,
							height: 36,
							borderRadius: "9999px",
							backgroundColor: mode === "add" ? "#2563EB" : "#60A5FA",
							border: "none",
							cursor: "pointer",
							display: "flex",
							alignItems: "center",
							justifyContent: "center",
						}}
					>
						<AddCircleOutline style={{ color: "#fff" }} />
					</button>

					<button
						onClick={() => setMode("update")}
						style={{
							width: 36,
							height: 36,
							borderRadius: "9999px",
							backgroundColor: mode === "update" ? "#2563EB" : "#60A5FA",
							border: "none",
							cursor: "pointer",
							display: "flex",
							alignItems: "center",
							justifyContent: "center",
						}}
					>
						<EditNoteOutlined style={{ color: "#fff" }} />
					</button>

					<button
						onClick={() => setMode("delete")}
						style={{
							width: 36,
							height: 36,
							borderRadius: "9999px",
							backgroundColor: mode === "delete" ? "#2563EB" : "#60A5FA",
							border: "none",
							cursor: "pointer",
							display: "flex",
							alignItems: "center",
							justifyContent: "center",
						}}
					>
						<DeleteOutline style={{ color: "#fff" }} />
					</button>
				</div>
			</DialogTitle>

			<DialogContent className="space-y-4 mt-4">
				{mode === "add" && (
					<div className="space-y-3">
						<div className="space-y-1">
							<FormLabel>Name</FormLabel>
							<TextField
								fullWidth
								value={newAbility.name}
								onChange={(e) =>
									setNewAbility({ ...newAbility, name: e.target.value })
								}
							/>
						</div>
						<div className="space-y-1">
							<FormLabel>Description</FormLabel>
							<TextField
								fullWidth
								value={newAbility.description}
								onChange={(e) =>
									setNewAbility({ ...newAbility, description: e.target.value })
								}
							/>
						</div>
						<div className="space-y-1">
							<FormLabel>Power</FormLabel>
							<TextField
								type="number"
								fullWidth
								value={newAbility.power}
								onChange={(e) =>
									setNewAbility({
										...newAbility,
										power: e.target.value.replace(/^0+/, ""),
									})
								}
							/>
						</div>
						<div className="space-y-1">
							<FormLabel>Pokemon</FormLabel>
							<Select
								fullWidth
								value={newAbility.pokemon_id}
								onChange={(e) =>
									setNewAbility({
										...newAbility,
										pokemon_id: Number(e.target.value),
									})
								}
							>
								{pokemons?.map((p) => (
									<MenuItem key={p.id} value={p.id}>
										{p.name}
									</MenuItem>
								))}
							</Select>
						</div>
					</div>
				)}

				{(mode === "update" || mode === "delete") && (
					<div className="overflow-x-auto">
						<table className="min-w-full border border-gray-200">
							<thead>
								<tr className="bg-gray-100">
									<th className="p-2 ">Name</th>
									<th className="p-2 ">Description</th>
									<th className="p-2 ">Power</th>
									<th className="p-2 ">Pokemon ID</th>
									<th className="p-2 ">Actions</th>
								</tr>
							</thead>
							<tbody>
								{paginatedAbilities?.map((ab: any) => (
									<tr key={ab.id} className="border-t align-middle">
										<td className="p-2 ">
											{editingId === ab.id ? (
												<TextField
													value={editedAbility.name}
													onChange={(e) =>
														setEditedAbility({
															...editedAbility,
															name: e.target.value,
														})
													}
												/>
											) : (
												ab.name
											)}
										</td>
										<td className="p-2 ">
											{editingId === ab.id ? (
												<TextField
													value={editedAbility.description}
													onChange={(e) =>
														setEditedAbility({
															...editedAbility,
															description: e.target.value,
														})
													}
												/>
											) : (
												ab.description
											)}
										</td>
										<td className="p-2 text-center">
											{editingId === ab.id ? (
												<TextField
													type="number"
													value={editedAbility.power}
													onChange={(e) =>
														setEditedAbility({
															...editedAbility,
															power: Number(e.target.value.replace(/^0+/, "")),
														})
													}
												/>
											) : (
												ab.power
											)}
										</td>
										<td className="p-2 text-center">{ab.pokemon_id}</td>
										<td className="p-2 text-center align-middle">
											<div className="flex gap-2 justify-center items-center">
												{mode === "update" && (
													<>
														{editingId === ab.id ? (
															<IconButton onClick={() => handleUpdate(ab.id)}>
																<Save />
															</IconButton>
														) : (
															<IconButton
																onClick={() => {
																	setEditingId(ab.id);
																	setEditedAbility(ab);
																}}
															>
																<Edit />
															</IconButton>
														)}
													</>
												)}
												{mode === "delete" && (
													<IconButton onClick={() => handleDelete(ab.id)}>
														<Delete />
													</IconButton>
												)}
											</div>
										</td>
									</tr>
								))}
							</tbody>
						</table>

						<div className="flex flex-col md:flex-row items-center justify-end gap-4 mt-6">
							<div className="text-sm font-medium text-gray-700 text-center md:text-left">
								Page {page} of {totalPages} — Showing{" "}
								{(page - 1) * pageSize + 1}–
								{Math.min(page * pageSize, abilities.length)} of{" "}
								{abilities.length}
							</div>

							<div className="flex items-center gap-3">
								<IconButton
									disabled={page === 1}
									onClick={() => setPage(page - 1)}
									sx={{
										width: 36,
										height: 36,
										borderRadius: "8px",
										color: "#000",
										bgcolor: "#fff",
										"&:hover": { bgcolor: "#f0f0f0" },
										"&.Mui-disabled": {
											opacity: 0.6,
											bgcolor: "#fff",
											color: "#000",
										},
									}}
								>
									<ChevronLeft />
								</IconButton>

								<IconButton
									disabled={page === totalPages}
									onClick={() => setPage(page + 1)}
									sx={{
										width: 36,
										height: 36,
										borderRadius: "8px",
										color: "#000",
										bgcolor: "#fff",
										"&:hover": { bgcolor: "#f0f0f0" },
										"&.Mui-disabled": {
											opacity: 0.6,
											bgcolor: "#fff",
											color: "#000",
										},
									}}
								>
									<ChevronRight />
								</IconButton>
							</div>
						</div>
					</div>
				)}
			</DialogContent>

			<DialogActions className="justify-end gap-2 px-4 py-3">
				<Button onClick={onClose} disabled={isLoading}>
					Cancel
				</Button>
				{mode === "add" && (
					<Button
						onClick={handleCreate}
						variant="contained"
						color="primary"
						disabled={isLoading}
					>
						Save
					</Button>
				)}
			</DialogActions>
		</Dialog>
	);
};

export default AbilityAdminModal;
