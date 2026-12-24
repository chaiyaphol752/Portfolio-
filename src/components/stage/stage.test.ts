import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { sheetTypes } from "@/components/pages/home/sheet-types";
import { buildingIds } from "./scene";

describe("3D stage", () => {
  it("has one building per project type, in the order the page tells them", () => {
    expect([...buildingIds]).toEqual([...sheetTypes]);
  });

  it("ships a prepared picture of every view for visitors without WebGL", () => {
    for (const name of ["overview", ...buildingIds, "night"]) {
      expect(existsSync(join(process.cwd(), "public/stage", `${name}.webp`)), name).toBe(true);
    }
  });
});
