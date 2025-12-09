import React from "react";

interface Ability {
	id: number;
	name: string;
	description: string;
	power: number;
}

interface Element {
	id: number;
	name: string;
	color: string;
}

export interface PokemonDetailed {
	id: number;
	name: string;
	image_url: string;
	hp: number;
	element: Element;
	abilities: Ability[];
}

interface PokemonCardProps {
	pokemon: PokemonDetailed;
}

const PokemonCard: React.FC<PokemonCardProps> = ({ pokemon }) => {
	return (
		<div
			className="rounded-lg p-4 w-full border-[#FFE358] border-5 shadow-xl min-h-100"
			style={{
				background: `linear-gradient(to bottom, ${pokemon.element.color}, #3A3A3A)`,
			}}
		>
			<p
				className="text-white/40"
				style={{ fontSize: "10px" }}
			>{`Pokemon no. 000${pokemon.id}`}</p>
			<div
				className="flex justify-between items-center mb-2 rounded-sm px-2"
				style={{
					background:
						"linear-gradient(to right, rgba(192,192,192,0.8), rgba(255,255,255,0.8))",
				}}
			>
				<h5 className="font-bold text-xl text-black-600">{pokemon.name}</h5>
				<div className="flex items-center space-x-1">
					<div className="flex items-center gap-0.5">
						<p style={{ fontSize: "12px" }}>HP</p>
						<span className="font-bold text-black">{pokemon.hp}</span>
					</div>
					<img
						src={`/images/types/${pokemon.element.name.toLowerCase()}.png`}
						alt={pokemon.element.name}
						className="w-6 h-6"
					/>
				</div>
			</div>
			<div className="mb-2 border-4 bg-white/50 border-white  rounded overflow-hidden">
				<img
					src={pokemon.image_url}
					alt={pokemon.name}
					className="w-full h-32 object-contain"
				/>
			</div>
			<div
				className="rounded-sm px-2 py-2"
				style={{
					background:
						"linear-gradient(to right, rgba(192,192,192,0.8), rgba(255,255,255,0.8))",
				}}
			>
				<p style={{ fontSize: "10px", marginBottom: "8px" }}>Abilities</p>
				{pokemon.abilities.map((ability) => (
					<div key={ability.id} className="mb-3">
						<div className="flex justify-between font-bold text-black-600">
							<span>{ability.name}</span>
							<span>{ability.power}</span>
						</div>
						<p className="text-black" style={{ fontSize: "12px" }}>
							{ability.description}
						</p>
					</div>
				))}
			</div>
		</div>
	);
};

export default PokemonCard;
