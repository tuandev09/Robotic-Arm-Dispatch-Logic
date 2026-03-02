import { sort, type StackType } from "../src/sort";

describe("sort", () => {
  test("returns STANDARD for non-bulky and non-heavy packages", () => {
    const result: StackType = sort(50, 50, 50, 5);
    expect(result).toBe("STANDARD"); // volume 125000, mass 5
  });

  test("bulky by volume only -> SPECIAL", () => {
    const result: StackType = sort(100, 100, 100, 10);
    expect(result).toBe("SPECIAL"); // volume 1,000,000
  });

  test("bulky by dimension only -> SPECIAL", () => {
    expect(sort(150, 10, 10, 5)).toBe("SPECIAL"); // width >= 150
    expect(sort(10, 150, 10, 5)).toBe("SPECIAL"); // height >= 150
    expect(sort(10, 10, 150, 5)).toBe("SPECIAL"); // length >= 150
  });

  test("heavy only -> SPECIAL", () => {
    const result: StackType = sort(50, 50, 50, 20);
    expect(result).toBe("SPECIAL"); // mass == 20
  });

  test("bulky and heavy -> REJECTED", () => {
    const result: StackType = sort(200, 200, 200, 25);
    expect(result).toBe("REJECTED");
  });

  test("edge case just below thresholds -> STANDARD", () => {
    const result: StackType = sort(99, 100, 101, 19.99);
    expect(result).toBe("STANDARD");
  });

  test("handles large but non-bulky volumes correctly", () => {
    // volume below threshold and all dimensions below 150
    const result: StackType = sort(100, 100, 90, 10);
    expect(result).toBe("STANDARD"); // 900,000 cm³
  });
});

