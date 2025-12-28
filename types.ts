export interface PokemonListItem {
  name: string;
  url: string;
}

export interface PokemonListResponse {
	count: number;
	prev: string | null;
  next: string | null;
  previous: string | null;
  results: PokemonListItem[];
}

export interface Pokemon {
	id: number;
	name: string;
	height: number;
	weight: number;
	sprites: {
		front_default: string;
		back_default: string;
		front_shiny: string;
		back_shiny: string;
	};
	abilities: {
		ability: {
			name: string;
			url: string;
		};
		is_hidden: boolean;
		slot: number;
	}[];
	stats: {
		base_stat: number;
		stat: {
			name: string;
			url: string;
		};
	}[];
	types: {
		slot: number;
		type: { 
			name: string;
			url: string;
		};
	}[];
}
