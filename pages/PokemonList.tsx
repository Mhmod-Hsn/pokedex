import { Link } from "expo-router";
import React from "react";
import { ScrollView } from "react-native";
import { PokemonCard } from "../components/PokemonCard";
import { POKEMON_API } from "../consts";
import { useFetch } from "../hooks";
import { PokemonListResponse } from "../types";

export const PokemonList = () => {
	const { data } = useFetch<PokemonListResponse>(
		`${POKEMON_API}pokemon?limit=151`
	);

	return (
		<ScrollView style={{ flex: 1, padding: 10 }}>
			{data?.results.map((pokemon) => (
				<Link
					href={{
						pathname: "/details",
						params: {
							name: pokemon.name,
						},
					}}
					key={pokemon.name}
					style={{
						padding: 10,
						flexGrow: 1,
					}}
				>
					<PokemonCard url={pokemon.url} name={pokemon.name} />
				</Link>
			))}
		</ScrollView>
	);
};
