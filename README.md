## Smarter Technology Package Sorter

This repository contains my solution to the **Core Engineering Technical Screen** for Smarter Technology’s robotic automation factory.

The idea is simple: given a package’s dimensions and mass, we decide which stack it belongs to so the robotic arm can route it correctly.

### Rules

- A package is **bulky** if:
  - Volume (width × height × length) is **≥ 1,000,000 cm³**, **or**
  - Any single dimension is **≥ 150 cm**
- A package is **heavy** if:
  - Mass is **≥ 20 kg**

Packages are dispatched to the following stacks:

- **STANDARD**: Not bulky **and** not heavy.
- **SPECIAL**: Bulky **or** heavy (but not both).
- **REJECTED**: Bulky **and** heavy.

The main function is written in TypeScript:

```ts
sort(width: number, height: number, length: number, mass: number): "STANDARD" | "SPECIAL" | "REJECTED"
```

### Project Structure

- `src/sort.ts` – core `sort` function that implements all the rules.
- `src/index.ts` – small CLI entry point so you can call the function from the terminal.
- `tests/sort.test.ts` – Jest test suite around the sorting behavior.

### Getting Started

1. **Install dependencies** (one-time setup)

   ```bash
   npm install
   ```

2. **Run tests** to make sure everything passes

   ```bash
   npm test
   ```

3. **Build the project** (compile TypeScript to JavaScript)

   ```bash
   npm run build
   ```

4. **Run the example script (after build)** to see the sorter in action

   ```bash
   node dist/src/index.js <width_cm> <height_cm> <length_cm> <mass_kg>
   ```

   Example:

   ```bash
   node dist/src/index.js 50 50 50 5
   # Output: STANDARD
   ```

5. **Run tests with coverage** if you want to see how well the code is exercised

   ```bash
   npm run test:coverage
   ```

   This generates a coverage summary in the console and a detailed HTML report under `coverage/lcov-report/index.html`.

### Notes

- Implemented in **TypeScript**, compiled to Node.js (CommonJS modules).
- No external runtime dependencies; only dev dependencies for TypeScript, testing, and linting.

### Evaluation Criteria (and how to check them)

Submissions for this exercise are assessed on a few specific areas. Here is how this project addresses each one and how you can verify them yourself:

- **Correct sorting logic**
  - Run the unit tests:
    ```bash
    npm test
    ```
  - All tests in `tests/sort.test.ts` should pass; they cover standard, special, and rejected cases, including threshold behaviors.

- **Code quality**
  - Run the linter:
    ```bash
    npm run lint
    ```
  - Fix any reported issues to keep the codebase clean, consistent, and type-safe.

- **Handling edge cases and inputs**
  - Threshold values are covered by tests (e.g. volume exactly `1_000_000`, mass exactly `20`, dimensions exactly `150`).
  - CLI input validation can be exercised by running:
    ```bash
    node dist/src/index.js <args...>
    ```
    and trying invalid inputs (missing or non-numeric values) to see the usage message.

- **Test coverage**
  - Generate coverage:
    ```bash
    npm run test:coverage
    ```
  - Check the summary in the terminal and open `coverage/lcov-report/index.html` in a browser for a detailed view to ensure the core logic is well covered.

