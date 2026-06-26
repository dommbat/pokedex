import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { initState } from "./state.js";
import { commandInspect } from "./command_inspect.js";
import type { Pokemon } from "./pokeapi.js";

describe("commandInspect", () => {
  const consoleLogSpy = vi.spyOn(console, "log").mockImplementation(() => undefined);

  beforeEach(() => {
    consoleLogSpy.mockClear();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  test("prints the stored details for a caught pokemon", async () => {
    const state = initState();
    state.pokedex.pidgey = {
      id: 16,
      name: "pidgey",
      base_experience: 50,
      height: 3,
      weight: 18,
      stats: [
        { base_stat: 40, stat: { name: "hp" } },
        { base_stat: 45, stat: { name: "attack" } },
        { base_stat: 40, stat: { name: "defense" } },
        { base_stat: 35, stat: { name: "special-attack" } },
        { base_stat: 35, stat: { name: "special-defense" } },
        { base_stat: 56, stat: { name: "speed" } },
      ],
      types: [
        { type: { name: "normal" } },
        { type: { name: "flying" } },
      ],
    } as Pokemon;

    await commandInspect(state, "pidgey");

    expect(consoleLogSpy).toHaveBeenCalledWith("Name: pidgey");
    expect(consoleLogSpy).toHaveBeenCalledWith("Height: 3");
    expect(consoleLogSpy).toHaveBeenCalledWith("Weight: 18");
    expect(consoleLogSpy).toHaveBeenCalledWith("Stats:");
    expect(consoleLogSpy).toHaveBeenCalledWith("  -hp: 40");
    expect(consoleLogSpy).toHaveBeenCalledWith("  -attack: 45");
    expect(consoleLogSpy).toHaveBeenCalledWith("  -special-attack: 35");
    expect(consoleLogSpy).toHaveBeenCalledWith("Types:");
    expect(consoleLogSpy).toHaveBeenCalledWith("  - normal");
    expect(consoleLogSpy).toHaveBeenCalledWith("  - flying");
  });

  test("prints a message if the pokemon has not been caught", async () => {
    const state = initState();

    await commandInspect(state, "pidgey");

    expect(consoleLogSpy).toHaveBeenCalledWith("you have not caught that pokemon");
  });
});
