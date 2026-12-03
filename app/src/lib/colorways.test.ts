// SPDX-FileCopyrightText: JR Lanteigne <root@dnim.dev>
// SPDX-License-Identifier: GPL-3.0-or-later
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { COLORWAYS } from "./colorways";

const css = readFileSync(
  fileURLToPath(new URL("../index.css", import.meta.url)),
  "utf8",
);

describe("colorways", () => {
  it("has a stylesheet block for every picker entry", () => {
    for (const cw of COLORWAYS) {
      expect(css).toContain(`:root[data-colorway="${cw.id}"] {`);
    }
  });

  it("uses unique ids", () => {
    expect(new Set(COLORWAYS.map((cw) => cw.id)).size).toBe(COLORWAYS.length);
  });
});
