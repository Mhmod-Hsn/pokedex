import { POKEMON_API } from "../consts";

export const fetchPokemons = async () => {
	try {
		const response = await fetch(`${POKEMON_API}pokemon?limit=151`);
		const data = await response.json();
		return data.results;
	} catch (error) {
		console.log(error);
	}
};

export const fetchPokemon = async (name: string) => {
	try {
		const response = await fetch(`${POKEMON_API}pokemon/${name}`);
		const data = await response.json();
		return data;
	} catch (error) {
		console.log(error);
	}
};
	