import { Image, StyleSheet, Text, View } from "react-native";
import { TYPE_TO_COLOR } from "../consts";
import { useFetch } from "../hooks";
import { Pokemon } from "../types";

type Props = {
	url: string;
	name: string;
};

export const PokemonCard = ({ url, name }: Props) => {
	const { data } = useFetch<Pokemon>(url);

	const firstType = (data?.types[0].type.name ||
		"normal") as keyof typeof TYPE_TO_COLOR;

	return (
		<View
			style={{
				...styles.container,
				borderColor: TYPE_TO_COLOR[firstType],
				backgroundColor: TYPE_TO_COLOR[firstType] + "20",
			}}
		>
			<Text
				style={{
					...styles.name,
					color: TYPE_TO_COLOR[firstType],
				}}
			>
				{name}
			</Text>
			<Text style={styles.type}>{firstType}</Text>
			<View style={styles.imageContainer}>
				<Image
					source={{ uri: data?.sprites.front_default ?? undefined }}
					style={styles.pokemonImage}
				/>
				<Image
					source={{ uri: data?.sprites.back_default ?? undefined }}
					style={styles.pokemonImage}
				/>
			</View>
		</View>
	);
};

const styles = StyleSheet.create({
	container: {
		borderRadius: 10,
		borderWidth: 1,
		padding: 10,
		width: "100%",
	},
	imageContainer: {
		flexDirection: "row",
		justifyContent: "space-around",
	},
	name: {
		fontSize: 20,
		fontWeight: "bold",
		textAlign: "center",
		textTransform: "capitalize",
	},
	type: {
		fontSize: 20,
		textAlign: "center",
		textTransform: "capitalize",
		color: "#aaa",
	},
	pokemonImage: {
		width: 150,
		height: 150,
	},
});
