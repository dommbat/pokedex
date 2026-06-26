import type { State } from "./state.js";

export function cleanInput(input: string): string[] {
  const cleanedInput = input.trim().toLowerCase().split(/\s+/);
  return cleanedInput;
}

export function startREPL(state: State) {
  const { readline: rl, commands } = state;

  rl.prompt();

  rl.on("line", async (input: string) => {
    const words = cleanInput(input);
    if (words.length === 0 || words[0] === "") {
      rl.prompt();
      return;
    }

    const commandName = words[0];
    const command = commands[commandName];
    const args = words.slice(1);

    if (!command) {
      console.log("Unknown command");
      rl.prompt();
      return;
    }

    try {
      await command.callback(state, ...args);
    } catch (error) {
      console.error(error);
    }

    rl.prompt();
  });
}