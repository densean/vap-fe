import { useState, useMemo, useEffect } from "react";
import {
	TextField,
	InputAdornment,
	Select,
	MenuItem,
	InputLabel,
	FormControl,
	CircularProgress,
	IconButton,
} from "@mui/material";

import { usePokemonsDetailed } from "../../../core/hooks/usePokemonsDetailed";
import { usePokemonDetailed } from "../../../core/hooks/usePokemonDetailed";
import PokemonCard, { type PokemonDetailed } from "../../common/pokemon-card";
import SearchIcon from "@mui/icons-material/Search";
import PokemonModal from "../../common/modal/view-pokemon";
import CreatePokemonModal from "../../common/modal/add-pokemon";
import { ChevronLeft, ChevronRight } from "@mui/icons-material";
import ElementAdminModal from "../../common/modal/manage-elements";
import AbilityAdminModal from "../../common/modal/manage-abilities";

const HeroSection = () => {
	return (
		<div
			className="
				h-100
				flex 
                flex-col
				items-center 
				justify-center 
				text-white
                gap-2
			"
			style={{
				background: "linear-gradient(90deg, #AEE58A, #48CC9B, #AEE58A)",
			}}
		>
			<h1 className="text-4xl font-extrabold text-center drop-shadow-lg">
				Explore Your Pokémon Collection
			</h1>
			<p className="px-6 text-center">
				Search, study, and explore detailed stats, elements, and abilities for
				every Pokémon in your collection.
			</p>
		</div>
	);
};

interface CtaSectionProps {
	search: string;
	setSearch: (value: string) => void;
	filterType: string;
	setFilterType: (value: string) => void;
	sortBy: string;
	setSortBy: (value: string) => void;
	types: string[];
}

const CtaSection = ({
	search,
	setSearch,
	filterType,
	setFilterType,
	sortBy,
	setSortBy,
	types,
}: CtaSectionProps) => {
	return (
		<div className="flex flex-col gap-4">
			<TextField
				value={search}
				onChange={(e) => setSearch(e.target.value)}
				placeholder="Search by name..."
				variant="outlined"
				size="small"
				fullWidth
				className="rounded-full"
				InputProps={{
					startAdornment: (
						<InputAdornment position="start">
							<SearchIcon className="text-gray-400" />
						</InputAdornment>
					),
					style: { borderRadius: "9999px" },
				}}
			/>

			<div className="flex justify-end gap-2">
				<FormControl size="small" className="w-36">
					<InputLabel>Filter by Type</InputLabel>
					<Select
						labelId="filter-type-label"
						value={filterType}
						onChange={(e) => setFilterType(e.target.value)}
						label="Filter by Type"
						style={{ borderRadius: "9999px" }}
					>
						{types.map((type) => (
							<MenuItem key={type} value={type}>
								{type}
							</MenuItem>
						))}
					</Select>
				</FormControl>

				<FormControl size="small">
					<InputLabel>Sort by</InputLabel>
					<Select
						value={sortBy}
						onChange={(e) => setSortBy(e.target.value)}
						label="Sort by"
						style={{ borderRadius: "9999px" }}
					>
						<MenuItem value={"name"} key={"name"}>
							Name
						</MenuItem>
						<MenuItem value={"hp"} key={"hp"}>
							HP
						</MenuItem>
					</Select>
				</FormControl>
			</div>
		</div>
	);
};

interface CardsSectionProps {
	filteredPokemons: PokemonDetailed[];
	onSelect: (id: number) => void;
}

const CardsSection = ({ filteredPokemons, onSelect }: CardsSectionProps) => {
	return (
		<section>
			<h4 className="font-bold text-2xl text-white mb-1">Pokedex Overview</h4>
			<p className="text-white/80 mb-6">
				Discover all the Pokémon you've gathered on your journey.
			</p>
			<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
				{filteredPokemons.map((pokemon) => (
					<div
						key={pokemon.id}
						className="cursor-pointer"
						onClick={() => onSelect(pokemon.id)}
					>
						<PokemonCard pokemon={pokemon} />
					</div>
				))}
			</div>
		</section>
	);
};

const DashboardPage = () => {
	const pokemons = usePokemonsDetailed();
	const [search, setSearch] = useState("");
	const [filterType, setFilterType] = useState("");
	const [sortBy, setSortBy] = useState("name");
	const [selectedId, setSelectedId] = useState<number | null>(null);
	const [isAddModalOpen, setIsAddModalOpen] = useState(false);
	const [isAbilityAdminOpen, setIsAbilityAdminOpen] = useState(false);
	const [isElementAdminOpen, setIsElementAdminOpen] = useState(false);

	const [page, setPage] = useState(1);
	const pageSize = 6;

	const selectedPokemon = usePokemonDetailed(selectedId ?? 0);

	const filteredPokemons = useMemo(() => {
		if (!pokemons) return [];

		let filtered = pokemons;

		if (search) {
			filtered = filtered.filter((p) =>
				p.name.toLowerCase().includes(search.toLowerCase())
			);
		}

		if (filterType) {
			filtered = filtered.filter(
				(p) => p.element?.name.toLowerCase() === filterType.toLowerCase()
			);
		}

		return filtered.sort((a, b) => {
			if (sortBy === "name") return a.name.localeCompare(b.name);
			if (sortBy === "hp") return b.hp - a.hp;
			return 0;
		});
	}, [pokemons, search, filterType, sortBy]);

	const paginatedPokemons = useMemo(() => {
		const start = (page - 1) * pageSize;
		return filteredPokemons.slice(start, start + pageSize);
	}, [filteredPokemons, page]);

	const totalPages = Math.ceil(filteredPokemons.length / pageSize);

	useEffect(() => {
		setPage(1);
	}, [search, filterType, sortBy]);

	const types = useMemo(() => {
		if (!pokemons) return [];
		return Array.from(
			new Set(pokemons.map((p) => p.element?.name || "Unknown"))
		);
	}, [pokemons]);

	if (!pokemons)
		return (
			<div className="flex justify-center items-center min-h-screen">
				<CircularProgress />
			</div>
		);

	return (
		<div className="">
			<HeroSection />

			<div className="w-full bg-white py-8">
				<div className="w-full max-w-6xl mx-auto flex flex-col md:flex-row items-center md:items-start px-4 lg:px-4 xl:px-0 justify-between gap-4">
					<span className="text-primary font-bold text-xl md:text-2xl text-center md:text-left">
						What do you want to do today?
					</span>

					<div className="flex flex-col md:flex-row gap-4 mt-2 md:mt-0">
						<button
							className="bg-green-500 text-white px-6 py-3 rounded-full hover:bg-green-600 transition transform hover:scale-105 duration-200"
							onClick={() => setIsAddModalOpen(true)}
						>
							+ Add Pokémon
						</button>
						<button
							className="bg-blue-500 text-white px-6 py-3 rounded-full hover:bg-blue-600 transition transform hover:scale-105 duration-200"
							onClick={() => setIsAbilityAdminOpen(true)}
						>
							Manage Abilities
						</button>
						<button
							className="bg-purple-500 text-white px-6 py-3 rounded-full hover:bg-purple-600 transition transform hover:scale-105 duration-200"
							onClick={() => setIsElementAdminOpen(true)}
						>
							Manage Elements
						</button>
					</div>
				</div>
				<div className="w-full flex justify-center px-4">
					<div className="w-full max-w-6xl pt-4 px-2 md:px-0">
						<CtaSection
							search={search}
							setSearch={setSearch}
							filterType={filterType}
							setFilterType={setFilterType}
							sortBy={sortBy}
							setSortBy={setSortBy}
							types={types}
						/>
					</div>
				</div>
			</div>

			<div className="relative w-full flex justify-center px-4 overflow-hidden">
				<div
					className="absolute inset-0 bg-cover"
					style={{
						backgroundImage: "url(/images/backgrounds/cards-background.jpg)",
					}}
				></div>

				<div className="relative w-full max-w-6xl bg-white/10 py-12 px-2 md:px-4 lg:px-12 xl:px-16 backdrop-blur-md">
					<CardsSection
						filteredPokemons={paginatedPokemons}
						onSelect={(id) => setSelectedId(id)}
					/>

					<div className="flex flex-col md:flex-row items-center justify-end gap-4 mt-8 text-white">
						<div className="text-sm font-medium text-center md:text-left">
							Page {page} of {totalPages} — Showing {(page - 1) * pageSize + 1}–
							{Math.min(page * pageSize, filteredPokemons.length)} of{" "}
							{filteredPokemons.length}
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
			</div>

			{selectedId && selectedPokemon && (
				<PokemonModal
					pokemon={selectedPokemon}
					open={!!selectedId}
					onClose={() => setSelectedId(null)}
				/>
			)}

			{isAddModalOpen && (
				<CreatePokemonModal
					open={isAddModalOpen}
					onClose={() => setIsAddModalOpen(false)}
				/>
			)}

			{isAbilityAdminOpen && (
				<AbilityAdminModal
					open={isAbilityAdminOpen}
					onClose={() => setIsAbilityAdminOpen(false)}
				/>
			)}

			{isElementAdminOpen && (
				<ElementAdminModal
					open={isElementAdminOpen}
					onClose={() => setIsElementAdminOpen(false)}
				/>
			)}
		</div>
	);
};

export default DashboardPage;
