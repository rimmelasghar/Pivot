import { describe, expect, it } from "vitest";
import { volumeKeyStep } from "./useVolumeKeys";

describe("volumeKeyStep", () => {
  it("maps volume keys to zoom steps", () => {
    expect(volumeKeyStep("AudioVolumeUp")).toBe(1);
    expect(volumeKeyStep("VolumeUp")).toBe(1);
    expect(volumeKeyStep("AudioVolumeDown")).toBe(-1);
    expect(volumeKeyStep("VolumeDown")).toBe(-1);
  });

  it("ignores other keys", () => {
    expect(volumeKeyStep("AudioVolumeMute")).toBeNull();
    expect(volumeKeyStep("ArrowUp")).toBeNull();
  });
});
