import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { NavbarDesktop } from "./navbar-desktop";
import { NAVBAR_TEXT } from "./navbar-copy";

vi.mock("next/link", () => ({ default: ({ href, children, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => <a href={href} {...props}>{children}</a> }));
vi.mock("next/navigation", () => ({
  usePathname: () => "/",
  useRouter: () => ({ prefetch: vi.fn(), push: vi.fn() }),
}));
vi.mock("@/ui/atoms/logo", () => ({ Logo: () => <span>CheckParadox</span> }));
vi.mock("@/ui/molecules/social-links", () => ({ SocialLinks: () => <div aria-label="Social links" /> }));
vi.mock("@/ui/atoms/navigation-menu", () => ({
  NavigationMenu: ({ children, ...props }: React.HTMLAttributes<HTMLElement>) => <nav {...props}>{children}</nav>,
  NavigationMenuItem: ({ children, ...props }: React.LiHTMLAttributes<HTMLLIElement>) => <li {...props}>{children}</li>,
  NavigationMenuLink: ({ render, children, ...props }: { render: React.ReactElement<{ href?: string }>; children: React.ReactNode; className?: string }) => <a href={render.props.href} className={props.className}>{children}</a>,
  NavigationMenuList: ({ children, ...props }: React.HTMLAttributes<HTMLUListElement>) => <ul {...props}>{children}</ul>,
}));

 describe("NavbarDesktop", () => {
  it("renders section navigation links with valid page anchors", () => {
    render(<NavbarDesktop copy={NAVBAR_TEXT.en} locale="en" onLocaleChange={vi.fn()} />);
    for (const [id, label] of [["signal-literacy", "AI & the network"], ["how-we-work", "How it works"], ["app", "App"], ["collaboration", "Collaboration"]]) {
      const link = screen.getAllByRole("link", { name: label }).find((item) => item.getAttribute("href") === `/#${id}`);
      expect(link).toBeDefined();
      expect(link).toHaveTextContent(label);
    }
  });
});
