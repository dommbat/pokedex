import type { State } from "./state.js";

export async function commandExplore(state: State, ...args: string[]): Promise<void> {
  const locationName = args.join(" ");

  if (!locationName) {
    console.log("Please provide a location area to explore.");
    return;
  }

  console.log(`Exploring ${locationName}...`);

  const location = await state.pokeapi.fetchLocation(locationName);
  const pokemonNames = location.pokemon_encounters?.map((encounter) => {
    if (typeof encounter === "object" && encounter !== null && "pokemon" in encounter) {
      const pokemon = (encounter as { pokemon?: { name: string } }).pokemon;
      return pokemon?.name;
    }

    return undefined;
  }).filter((name): name is string => typeof name === "string");

  console.log("Found Pokemon:");
  for (const pokemonName of pokemonNames ?? []) {
    console.log(` - ${pokemonName}`);
  }
}
