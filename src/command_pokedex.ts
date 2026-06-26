import type { State } from "./state.js";

export async function commandPokedex(state: State): Promise<void> {
  const pokemonNames = Object.keys(state.pokedex).sort();

  console.log("Your Pokedex:");
  for (const pokemonName of pokemonNames) {
    console.log(` - ${pokemonName}`);
  }
}
