import { render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ScrollEntry } from "./scroll-entry";

describe("ScrollEntry", () => {
  afterEach(() => {
    window.history.replaceState({}, "", "/");
    vi.restoreAllMocks();
  });

  it("starts a fresh visit at the top without smooth anchor animation", () => {
    const scrollTo = vi.spyOn(window, "scrollTo").mockImplementation(() => undefined);
    render(<ScrollEntry />);
    expect(scrollTo).toHaveBeenCalledWith({ top: 0, left: 0, behavior: "instant" });
  });

  it("does not override an explicit URL anchor", () => {
    window.history.replaceState({}, "", "/en#practice");
    const scrollTo = vi.spyOn(window, "scrollTo").mockImplementation(() => undefined);
    render(<ScrollEntry />);
    expect(scrollTo).not.toHaveBeenCalled();
  });
});
