import { useState } from "react";
import {
	Dialog,
	DialogTitle,
	DialogContent,
	DialogActions,
	TextField,
	FormLabel,
	Button,
	IconButton,
} from "@mui/material";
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
import {
	useGetElements,
	useCreateElement,
	useUpdateElement,
	useDeleteElement,
} from "../../../../core/hooks/useElements";

interface ElementAdminModalProps {
	open: boolean;
	onClose: () => void;
}

const ElementAdminModal = ({ open, onClose }: ElementAdminModalProps) => {
	const { data: elements, isLoading } = useGetElements();
	const { mutate: createMutation } = useCreateElement();
	const firstElementId = elements?.[0]?.id ?? 0;
	const { mutate: updateMutation } = useUpdateElement(firstElementId);
	const { mutate: deleteMutation } = useDeleteElement();

	const [mode, setMode] = useState<"add" | "update" | "delete">("add");

	const [page, setPage] = useState(1);
	const pageSize = 5;

	const totalPages = Math.ceil((elements?.length ?? 0) / pageSize);

	const paginatedElements = elements?.slice(
		(page - 1) * pageSize,
		page * pageSize
	);

	const [newElement, setNewElement] = useState({
		name: "",
		color: "",
	});

	const [editingId, setEditingId] = useState<number | null>(null);
	const [editedElement, setEditedElement] = useState<any>({});

	if (isLoading || !elements) return;

	// CRUD handlers
	const handleCreate = () => {
		createMutation(newElement);
		setNewElement({ name: "", color: "" });
	};

	const handleUpdate = (id: number) => {
		updateMutation({ ...editedElement });
		setEditingId(null);
	};

	const handleDelete = (id: number) => {
		deleteMutation(id);
	};

	return (
		<Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
			{/* Header */}
			<DialogTitle
				sx={{
					background: "linear-gradient(90deg,  #AD46FF, #C389F2, #700AC0)",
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
				<span>Elements Admin</span>

				<div className="flex gap-2 mt-2 flex-wrap">
					<button
						onClick={() => setMode("add")}
						style={{
							width: 36,
							height: 36,
							borderRadius: "9999px",
							backgroundColor: mode === "add" ? "#AD46FF" : "#C389F2",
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
							backgroundColor: mode === "update" ? "#AD46FF" : "#C389F2",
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
							backgroundColor: mode === "delete" ? "#AD46FF" : "#C389F2",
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
								value={newElement.name}
								onChange={(e) =>
									setNewElement({ ...newElement, name: e.target.value })
								}
							/>
						</div>

						<div className="space-y-1">
							<FormLabel>Color</FormLabel>
							<TextField
								fullWidth
								value={newElement.color}
								onChange={(e) =>
									setNewElement({ ...newElement, color: e.target.value })
								}
							/>
						</div>
					</div>
				)}

				{(mode === "update" || mode === "delete") && (
					<div className="overflow-x-auto">
						<table className="min-w-full border border-gray-200">
							<thead>
								<tr className="bg-gray-100">
									<th className="p-2">Name</th>
									<th className="p-2">Color</th>
									<th className="p-2">Actions</th>
								</tr>
							</thead>

							<tbody>
								{paginatedElements?.map((el) => (
									<tr key={el.id} className="border-t align-middle">
										<td className="p-2">
											{editingId === el.id ? (
												<TextField
													value={editedElement.name}
													onChange={(e) =>
														setEditedElement({
															...editedElement,
															name: e.target.value,
														})
													}
												/>
											) : (
												el.name
											)}
										</td>

										<td className="p-2">
											{editingId === el.id ? (
												<TextField
													value={editedElement.color}
													onChange={(e) =>
														setEditedElement({
															...editedElement,
															color: e.target.value,
														})
													}
												/>
											) : (
												el.color
											)}
										</td>

										<td className="p-2 text-center">
											<div className="flex gap-2 justify-center items-center">
												{mode === "update" && (
													<>
														{editingId === el.id ? (
															<IconButton
																onClick={() => {
																	onClose();
																	handleUpdate(el.id);
																}}
															>
																<Save />
															</IconButton>
														) : (
															<IconButton
																onClick={() => {
																	onClose();
																	setEditingId(el.id);
																	setEditedElement(el);
																}}
															>
																<Edit />
															</IconButton>
														)}
													</>
												)}

												{mode === "delete" && (
													<IconButton onClick={() => handleDelete(el.id)}>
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
								{Math.min(page * pageSize, elements.length)} of{" "}
								{elements.length}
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
						onClick={() => {
							handleCreate();
							onClose();
						}}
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

export default ElementAdminModal;
