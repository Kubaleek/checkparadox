import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { NotFoundView } from "./[locale]/not-found";

describe("localized 404 view", () => {
  it("renders English recovery links", () => {
    render(<NotFoundView locale="en" />);
    expect(screen.getByRole("heading", { name: "This page slipped out of frame." })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Return to the homepage" })).toHaveAttribute("href", "/en");
    expect(screen.getByRole("link", { name: "Explore the practice" })).toHaveAttribute("href", "/en#practice");
  });

  it("renders the Polish content for the Polish route", () => {
    render(<NotFoundView locale="pl" />);
    expect(screen.getByRole("heading", { name: "Ta strona wymknęła się z kadru." })).toBeInTheDocument();
  });
});
