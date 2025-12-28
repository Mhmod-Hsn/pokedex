import { Stack, useLocalSearchParams } from "expo-router";
import React from "react";
import { ScrollView } from "react-native";
import { PokemonDetails } from "../pages/PokemonDetails";

export default function Details() {
	const { name } = useLocalSearchParams();
	return (
		<>
			<Stack.Screen options={{ title: name as string }} />
			<ScrollView > 
				<PokemonDetails name={name as string} />
			</ScrollView>
		</>
	);
}
