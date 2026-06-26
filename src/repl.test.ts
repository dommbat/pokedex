import { cleanInput } from "./repl.js";
import { describe, expect, test } from "vitest";

describe.each([
  {
    input: "  hello  world  ",
    expected: ["hello", "world"],
  },
  {
    input: "   foo\tbar  baz  ",
    expected: ["foo", "bar", "baz"],
  },
])("cleanInput(%p)", ({ input, expected }) => {
  test(`returns ${JSON.stringify(expected)} for ${JSON.stringify(input)}`, () => {
    expect(cleanInput(input)).toEqual(expected);
  });
});