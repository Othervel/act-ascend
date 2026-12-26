import { fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { expect, it, vi } from "vitest";
import { PillTabs } from "@/components/act/ui";
import { focusOnMount } from "@/hooks/focus";

it("moves between tabs with the arrow keys and doesn't pass them on to the page", () => {
  const page = vi.fn();
  window.addEventListener("keydown", page);
  function Tabs() {
    const [v, setV] = useState("a");
    return <PillTabs label="Pick" value={v} onChange={setV} options={[{ value: "a", label: "A" }, { value: "b", label: "B" }, { value: "c", label: "C" }]} />;
  }
  render(<Tabs />);
  const on = () => screen.getByRole("tab", { selected: true });
  on().focus();
  for (const [key, name] of [["ArrowRight", "B"], ["End", "C"], ["ArrowRight", "A"], ["ArrowLeft", "C"], ["Home", "A"]] as const) {
    fireEvent.keyDown(on(), { key });
    expect(on()).toHaveTextContent(name);
    expect(on()).toHaveFocus();
  }
  expect(screen.getAllByRole("tab").filter((t) => t.tabIndex === 0)).toHaveLength(1);
  expect(page).not.toHaveBeenCalled();
  window.removeEventListener("keydown", page);
});

it("moves focus to a result when it appears", () => {
  render(<p ref={focusOnMount} tabIndex={-1}>Correct.</p>);
  expect(screen.getByText("Correct.")).toHaveFocus();
});
