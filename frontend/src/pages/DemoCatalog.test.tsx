import { expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import DemoCatalog from "./DemoCatalog";

it("filters, sorts and saves samples without touching the real catalog", () => {
  const { unmount } = render(<DemoCatalog />);
  const button = (name: string) => screen.getByRole("button", { name });
  expect(screen.getAllByRole("article")).toHaveLength(6);
  fireEvent.click(button("Audio"));
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "low" } });
  expect(screen.getAllByRole("article")[0]).toHaveTextContent("Echo Pocket");
  fireEvent.click(button("Save Echo Pocket"));
  fireEvent.click(button("Saved (1)"));
  expect(screen.getAllByRole("article")).toHaveLength(1);
  fireEvent.change(screen.getByRole("searchbox"), { target: { value: "camera" } });
  expect(screen.queryByRole("article")).toBeNull();
  fireEvent.click(button("Show all products"));
  expect(screen.getAllByRole("article")).toHaveLength(6);
  unmount();
  render(<DemoCatalog />);
  expect(button("Saved (0)")).toBeInTheDocument();
});
