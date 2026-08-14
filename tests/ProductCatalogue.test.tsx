import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import ProductCatalogue from "@/components/ProductCatalogue";

describe("ProductCatalogue", () => {
  it("shows all products and filters by category", async () => {
    render(<ProductCatalogue />);
    expect(screen.getAllByRole("article")).toHaveLength(6);
    await userEvent.click(screen.getByRole("button", { name: "Bags" }));
    expect(screen.getAllByRole("article")).toHaveLength(1);
    expect(screen.getByText("Linen Weekender")).toBeInTheDocument();
  });
});
