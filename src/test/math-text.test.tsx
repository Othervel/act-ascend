import { expect, it } from "vitest";
import { render } from "@testing-library/react";
import { MathText } from "@/components/act/MathText";

it("shows *word* as italics and leaves math and prices alone", () => {
  const { container } = render(<MathText text={"The word *tolerated* costs \\$5 when $2 * 3 * 4 = 24$ & 2 * 3 * 4"} />);
  expect(container.querySelectorAll("em")).toHaveLength(1);
  expect(container.querySelector("em")?.textContent).toBe("tolerated");
  expect(container.textContent).toContain("$5 when");
  expect(container.textContent).toContain("& 2 * 3 * 4");
});
