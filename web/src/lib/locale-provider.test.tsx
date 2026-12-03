import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { LocaleProvider, useLocale } from "@/lib/LocaleProvider";
import { LanguageSwitcher } from "@/ui/atoms/language-switcher";
import { HomeSections } from "@/ui/organisms/landing/home-sections";

const navigation = vi.hoisted(() => ({ refresh: vi.fn() }));
vi.mock("next/navigation", () => ({
  usePathname: () => "/",
  useRouter: () => ({ refresh: navigation.refresh }),
}));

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
  StoreMark: () => null,
  NetworkArtwork: () => null,
  SignalPathArtwork: () => null,
  SpeedArtwork: () => null,
  SyntheticArtwork: () => null,
}));
vi.mock("@/artwork/team", () => ({ MemberEmblem: () => null, PortraitFrame: () => null, SocialIcon: () => null }));
vi.mock("@/artwork/footer", () => ({ CloseArtwork: () => null }));

function LocaleControl() {
  const { locale, setLocale } = useLocale();
  return <><output>{locale}</output><LanguageSwitcher locale={locale} label="Choose language" onSelect={setLocale} /><HomeSections locale={locale} /></>;
}

describe("single-path locale selection", () => {
  it("updates page content in place, persists the cookie, and refreshes server-rendered content", async () => {
    navigation.refresh.mockClear();
    render(<LocaleProvider initialLocale="pl"><LocaleControl /></LocaleProvider>);
    expect(screen.getByText("pl")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "English" }));
    expect(await screen.findByText("en")).toBeInTheDocument();
    expect(await screen.findByRole("heading", { name: "Looks convincing. Is it true?" })).toBeInTheDocument();
    await waitFor(() => expect(document.cookie).toContain("paradox-locale=en"));
    expect(document.documentElement.lang).toBe("en");
    expect(navigation.refresh).toHaveBeenCalledOnce();
    expect(window.location.pathname).toBe("/");
  });
});
