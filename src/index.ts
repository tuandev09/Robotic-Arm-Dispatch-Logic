import { sort, type StackType } from "./sort";

/**
 * Example usage from the command line:
 *
 *   node dist/src/index.js 50 50 50 5
 */
function main(): void {
  const [width, height, length, mass] = process.argv.slice(2).map(Number);

  if (
    [width, height, length, mass].some(
      (value) => Number.isNaN(value) || !Number.isFinite(value),
    )
  ) {
    console.error(
      "Usage: node dist/src/index.js <width_cm> <height_cm> <length_cm> <mass_kg>",
    );
    process.exit(1);
  }

  const result: StackType = sort(width, height, length, mass);
  console.log(result);
}

if (require.main === module) {
  main();
}

export { sort, type StackType };

