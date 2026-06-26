import type { State } from "./state.js";

export async function commandCatch(state: State, ...args: string[]): Promise<void> {
  const pokemonName = args.join(" ");

  if (!pokemonName) {
    console.log("Please provide a Pokémon to catch.");
    return;
  }

  console.log(`Throwing a Pokeball at ${pokemonName}...`);

  const pokemon = await state.pokeapi.fetchPokemon(pokemonName);
  const catchChance = Math.max(0.05, 1 - pokemon.base_experience / 300);
  const caught = Math.random() < catchChance;

  if (caught) {
    console.log(`${pokemonName} was caught!`);
    console.log("You may now inspect it with the inspect command.");
    state.pokedex[pokemon.name] = pokemon;
  } else {
    console.log(`${pokemonName} escaped!`);
  }
}
