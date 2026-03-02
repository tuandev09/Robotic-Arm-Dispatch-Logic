export type StackType = "STANDARD" | "SPECIAL" | "REJECTED";

/**
 * Sort a package into the correct stack based on its
 * dimensions (in cm) and mass (in kg).
 *
 * Rules:
 * - Bulky if:
 *   - volume (w * h * l) >= 1_000_000 cm³ OR
 *   - any single dimension >= 150 cm
 * - Heavy if:
 *   - mass >= 20 kg
 *
 * Stacks:
 * - "REJECTED": bulky AND heavy
 * - "SPECIAL" : bulky OR heavy (bulky OR heavy, but not both)
 * - "STANDARD": not bulky AND not heavy
 */
export function sort(
  width: number,
  height: number,
  length: number,
  mass: number,
): StackType {
  const volume = width * height * length;

  const isBulky =
    volume >= 1_000_000 ||
    width >= 150 ||
    height >= 150 ||
    length >= 150;

  const isHeavy = mass >= 20;

  if (isBulky && isHeavy) {
    return "REJECTED";
  }

  if (isBulky || isHeavy) {
    return "SPECIAL";
  }

  return "STANDARD";
}

