import { Stack } from "expo-router";

export default function RootLayout() {
	return (
		<Stack>
			<Stack.Screen name="index" />
			<Stack.Screen name="details"
				options={{
				title: "Pokemon Details",
				headerBackButtonDisplayMode: "minimal",
				
				presentation: "formSheet",
				sheetGrabberVisible: true,
				sheetAllowedDetents: [0.8, 1],
				headerShown: false,
			}}/>
		</Stack>
	);
}
