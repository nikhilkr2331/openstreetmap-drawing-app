import * as turf from "@turf/turf";
import type { Feature, Polygon } from "geojson";

/**
 * Returns:
 * - null → fully enclosed (BLOCK)
 * - trimmed polygon → overlap removed
 */
export function handlePolygonOverlap(
  newPoly: Feature<Polygon>,
  existing: Feature<Polygon>[]
): Feature<Polygon> | null {
  let result: Feature<Polygon> | null = newPoly;

  for (const poly of existing) {
    // If new polygon fully encloses old → BLOCK
    if (turf.booleanContains(newPoly, poly)) {
      return null;
    }

    // If overlap → trim
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const intersection = (turf as any).intersect(result, poly);
    if (intersection) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const diff = (turf as any).difference(result, poly);
      if (!diff) return null;
      result = diff as Feature<Polygon>;
    }
  }

  return result;
}
