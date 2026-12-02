import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { LanguageSwitcher } from "./language-switcher";

describe("LanguageSwitcher", () => {
  it("marks the current locale and requests the other locale on click", () => {
    const onSelect = vi.fn();
    render(<LanguageSwitcher locale="en" label="Choose language" onSelect={onSelect} />);

    expect(screen.getByRole("button", { name: "English" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "Polski" })).toHaveAttribute("aria-pressed", "false");
    fireEvent.click(screen.getByRole("button", { name: "Polski" }));
    expect(onSelect).toHaveBeenCalledWith("pl");
  });
});
