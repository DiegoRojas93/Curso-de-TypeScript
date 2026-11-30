export interface Pokedex {
    pokemon: Pokemon[];
}

export interface Pokemon {
    id:              number;
    num:             string;
    name:            string;
    img:             string;
    type:            Type[];
    height:          string;
    weight:          string;
    candy:           string;
    candy_count?:    number;
    egg:             Egg;
    spawn_chance:    number;
    avg_spawns:      number;
    spawn_time:      string;
    multipliers:     number[] | null;
    weaknesses:      Type[];
    next_evolution?: Evolution[];
    prev_evolution?: Evolution[];
}

export type Egg = "2 km" | "Not in Eggs" | "5 km" | "10 km" | "Omanyte Candy";

export interface Evolution {
    num:  string;
    name: string;
}

export type Type = "Fire" | "Ice" | "Flying" | "Psychic" | "Water" | "Ground" | "Rock" | "Electric" | "Grass" | "Fighting" | "Poison" | "Bug" | "Fairy" | "Ghost" | "Dark" | "Steel" | "Dragon" | "Normal";
