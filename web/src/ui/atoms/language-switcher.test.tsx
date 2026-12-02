import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { LanguageSwitcher } from "./language-switcher";

const { prefetch } = vi.hoisted(() => ({ prefetch: vi.fn() }));

vi.mock("next/navigation", () => ({
  usePathname: () => "/en",
  useRouter: () => ({ prefetch }),
}));

describe("LanguageSwitcher", () => {
  afterEach(() => {
    cleanup();
    vi.clearAllMocks();
  });

  it("marks the current locale and requests the other locale on click", () => {
    const onSelect = vi.fn();
    render(<LanguageSwitcher locale="en" label="Choose language" onSelect={onSelect} />);

    expect(screen.getByRole("button", { name: "English" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "Polski" })).toHaveAttribute("aria-pressed", "false");
    fireEvent.click(screen.getByRole("button", { name: "Polski" }));
    expect(onSelect).toHaveBeenCalledWith("pl");
  });

  it("prefetches the other locale when its button is pointed at", () => {
    render(<LanguageSwitcher locale="en" label="Choose language" onSelect={vi.fn()} />);

    fireEvent.pointerEnter(screen.getByRole("button", { name: "Polski" }));

    expect(prefetch).toHaveBeenCalledWith("/pl");
  });
});
