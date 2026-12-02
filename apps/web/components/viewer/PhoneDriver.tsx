"use client";

import { useFrame } from "@react-three/fiber";
import type { Group } from "three";
import { motionStore, smoothingAlpha } from "@/lib/motion";

/** Moves the model towards the phone's rotation and zoom every frame (no allocations, no React state). */
export function PhoneDriver({ model }: { model: React.RefObject<Group | null> }) {
  useFrame((_, dt) => {
    const s = motionStore.getState();
    const group = model.current;
    if (!group) return;
    // Clamp dt so a background tab does not snap in one huge step.
    const alpha = smoothingAlpha(Math.min(dt, 0.1));
    const scale = group.scale.x + (s.zoom - group.scale.x) * alpha;
    group.scale.setScalar(Math.abs(scale - s.zoom) < 1e-4 ? s.zoom : scale);
    if (s.hasTarget) group.quaternion.slerp(s.target, alpha);
  });
  return null;
}
