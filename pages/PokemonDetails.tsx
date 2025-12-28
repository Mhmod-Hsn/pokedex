import React, { useState } from "react";
import { Image, Pressable, ScrollView, Text, View } from "react-native";
import { useFetch } from "../hooks";
import { Pokemon } from "../types";
type Props = {
	name: string;
};

export const PokemonDetails = ({ name }: Props) => {
	const [toggleFrontImage, setToggleFrontImage] = useState(true);

	const { data, isLoading } = useFetch<Pokemon>(
		`https://pokeapi.co/api/v2/pokemon/${name}`
	);

	if (isLoading) {
		return (
			<View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
				<Text>Loading...</Text>
			</View>
		);
	}

	if (!data) {
		return (
			<View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
				<Text>Pokemon not found</Text>
			</View>
		);
	}

	return (
		<ScrollView
			contentContainerStyle={{
				paddingBlockStart: 30,
				padding: 16,
				backgroundColor: "#fff",
				flexGrow: 1,
				gap: 20,
			}}
		>
			{/* Header Section */}
			<View style={{ alignItems: "center" }}>
				<Pressable onPress={() => setToggleFrontImage(!toggleFrontImage)}>
					<View
						style={{
							backgroundColor: "#f2f2f2",
							borderRadius: 100,
							padding: 20,
							marginBottom: 16,
						}}
					>
						<Image
							source={{
								uri: toggleFrontImage
									? data.sprites.front_default
									: data.sprites.back_default,
							}}
							style={{ width: 200, height: 200 }}
							resizeMode="contain"
						/>
					</View>
				</Pressable>
				<Text
					style={{
						fontSize: 32,
						fontWeight: "bold",
						textTransform: "capitalize",
						color: "#333",
					}}
				>
					{data.name}
				</Text>
				<Text style={{ fontSize: 16, color: "#666" }}>
					#{data.id.toString().padStart(3, "0")}
				</Text>
			</View>

			{/* Types Section */}
			<View style={{ flexDirection: "row", justifyContent: "center", gap: 8 }}>
				{data.types.map((t) => (
					<View
						key={t.type.name}
						style={{
							backgroundColor: "#ee5253",
							paddingHorizontal: 12,
							paddingVertical: 6,
							borderRadius: 16,
						}}
					>
						<Text
							style={{
								color: "white",
								fontWeight: "bold",
								textTransform: "capitalize",
							}}
						>
							{t.type.name}
						</Text>
					</View>
				))}
			</View>

			{/* Physical Attributes */}
			<View
				style={{
					flexDirection: "row",
					justifyContent: "space-around",
					padding: 16,
					backgroundColor: "#f8f9fa",
					borderRadius: 12,
				}}
			>
				<View style={{ alignItems: "center" }}>
					<Text style={{ fontSize: 14, color: "#666" }}>Height</Text>
					<Text style={{ fontSize: 18, fontWeight: "600" }}>
						{data.height / 10} m
					</Text>
				</View>
				<View style={{ alignItems: "center" }}>
					<Text style={{ fontSize: 14, color: "#666" }}>Weight</Text>
					<Text style={{ fontSize: 18, fontWeight: "600" }}>
						{data.weight / 10} kg
					</Text>
				</View>
			</View>

			{/* Stats Section */}
			<View>
				<Text style={{ fontSize: 20, fontWeight: "bold", marginBottom: 12 }}>
					Base Stats
				</Text>
				{data.stats.map((stat) => (
					<View key={stat.stat.name} style={{ marginBottom: 8 }}>
						<View
							style={{
								flexDirection: "row",
								justifyContent: "space-between",
								marginBottom: 4,
							}}
						>
							<Text style={{ textTransform: "capitalize", color: "#666" }}>
								{stat.stat.name}
							</Text>
							<Text style={{ fontWeight: "600" }}>{stat.base_stat}</Text>
						</View>
						<View
							style={{
								height: 8,
								backgroundColor: "#e0e0e0",
								borderRadius: 4,
								overflow: "hidden",
							}}
						>
							<View
								style={{
									height: "100%",
									width: `${Math.min(stat.base_stat, 100)}%`,
									backgroundColor: "#4caf50",
								}}
							/>
						</View>
					</View>
				))}
			</View>

			{/* Abilities Section */}
			<View>
				<Text style={{ fontSize: 20, fontWeight: "bold", marginBottom: 8 }}>
					Abilities
				</Text>
				<View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
					{data.abilities.map((ability) => (
						<View
							key={ability.ability.name}
							style={{
								backgroundColor: "#e3f2fd",
								paddingHorizontal: 12,
								paddingVertical: 8,
								borderRadius: 8,
								borderWidth: 1,
								borderColor: "#90caf9",
							}}
						>
							<Text style={{ textTransform: "capitalize", color: "#1565c0" }}>
								{ability.ability.name} {ability.is_hidden && "(Hidden)"}
							</Text>
						</View>
					))}
				</View>
			</View>
		</ScrollView>
	);
};
