import axios from "axios"
import type { Pokemon } from "./Interfaces/Pokedex"

export const getPokemon = async (numberId: number): Promise<Pokemon> => {
  try {
    const { data } = await axios.get<Pokemon>(`https://pokeapi.co/api/v2/pokemon/${ numberId }`);

    return data;

  } catch (error) {

    if (axios.isAxiosError(error)) {
      throw new Error(
        `Error al consultar Pokémon: ${error.response?.status ?? error.message}`
      );
    }

    throw error;
  }
};