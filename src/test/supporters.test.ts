import { describe, expect, it } from "vitest";

import { readSupporters, supporters } from "@/lib/supporters";

describe("supporters", () => {
  it("starts as an empty list", () => {
    expect(supporters).toEqual([]);
  });

  it("reads names and notes and skips malformed entries", () => {
    expect(
      readSupporters([{ name: "Ada", note: "Great tool" }, { note: "no name" }, "x", { name: "Bo" }]),
    ).toEqual([
      { name: "Ada", note: "Great tool" },
      { name: "Bo", note: "" },
    ]);
  });

  it("treats anything that is not a list as empty", () => {
    expect(readSupporters({ name: "Ada" })).toEqual([]);
  });
});
