import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { LocaleProvider, useLocale } from "@/lib/LocaleProvider";
import { LanguageSwitcher } from "@/ui/atoms/language-switcher";
import { HomeSections } from "@/ui/organisms/landing/home-sections";

const navigation = vi.hoisted(() => ({ pathname: "/pl", push: vi.fn((href: string) => { navigation.pathname = href.split(/[?#]/)[0]; }) }));
vi.mock("next/navigation", () => ({ useRouter: () => ({ push: navigation.push }), usePathname: () => navigation.pathname }));

vi.mock("next/link", () => ({ default: ({ href, children, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => <a href={href} {...props}>{children}</a> }));
vi.mock("next/image", () => ({ default: (props: React.ImgHTMLAttributes<HTMLImageElement>) => <span aria-label={props.alt ?? "image"} /> }));
vi.mock("@/artwork", () => ({
  BadgeIcon: () => null,
  ConnectorArtwork: () => null,
  PhoneBackdrop: () => null,
  CategoryMark: () => null,
  InvitationArtwork: () => null,
  OriginMark: () => null,
  FieldMap: () => null,
  PracticeArtwork: () => null,
  StoreMark: () => null,
}));
vi.mock("@/artwork/team", () => ({ MemberEmblem: () => null, PortraitFrame: () => null, SocialIcon: () => null }));
vi.mock("@/artwork/footer", () => ({ CloseArtwork: () => null }));

function LocaleControl() {
  const { locale, setLocale } = useLocale();
  return <><output>{locale}</output><LanguageSwitcher locale={locale} label="Choose language" onSelect={setLocale} /><HomeSections locale={locale} /></>;
}

describe("server initialized locale and client language selection", () => {
  it("starts with the SSR locale and updates content when navigation changes the locale route", async () => {
    navigation.pathname = "/pl";
    const view = render(<LocaleProvider initialLocale="pl"><LocaleControl /></LocaleProvider>);
    expect(screen.getByText("pl")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "English" }));
    expect(navigation.push).toHaveBeenCalledWith("/en", { scroll: false });
    view.rerender(<LocaleProvider initialLocale="pl"><LocaleControl /></LocaleProvider>);
    expect(await screen.findByText("en")).toBeInTheDocument();
    expect(await screen.findByRole("heading", { name: "Looks convincing. Is it true?" })).toBeInTheDocument();
    await waitFor(() => expect(document.cookie).toContain("paradox-locale=en"));
    expect(document.documentElement.lang).toBe("en");
  });
});
