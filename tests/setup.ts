import "@testing-library/jest-dom/vitest";
import { afterEach } from "vitest";
import { cleanup } from "@testing-library/react";

// @testing-library/react does not auto-cleanup under Vitest the way it does
// under Jest — without this, components rendered in one test leak into the
// next test's DOM and queries like getByText start matching multiple nodes.
afterEach(() => {
  cleanup();
});
