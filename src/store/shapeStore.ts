import { create } from "zustand";
import type { Feature } from "geojson";

export interface ShapeState {
  features: Feature[];
  addFeature: (feature: Feature) => void;
}

export const useShapeStore = create<ShapeState>((set: (p: Partial<ShapeState> | ((s: ShapeState) => Partial<ShapeState>)) => void) => ({
  features: [],
  addFeature: (feature: Feature) =>
    set((state: ShapeState) => ({
      features: [...state.features, feature],
    })),
}));
