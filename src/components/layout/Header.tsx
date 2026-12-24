import { Menu } from "lucide-react";
import { useEffect, useState } from "react";

import { Bars } from "@/components/brand/Bars";
import { Logo } from "@/components/brand/Logo";
import { AppLink } from "@/components/common/AppLink";
import { buttonClass } from "@/components/common/button-class";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { useContent, useSitePath } from "@/i18n";
import { cn } from "@/lib/utils";

import { LanguageSwitch } from "./LanguageSwitch";
import { useUi } from "./ui-state";

/** Pages that open on a full plane of colour: the header starts transparent there. */
const DARK_OPENINGS = [
  "/",
  "/recrutement",
  "/coaching",
  "/conseil",
  "/le-cabinet",
  "/offres",
  "/blog",
  "/contact",
  "/rendez-vous",
];
/** Coaching opens on gold: the header stays transparent but written in Night. */
const GOLD_OPENING = "/coaching";

const isCurrent = (pathname: string, href: string) =>
  pathname === href || pathname.startsWith(`${href}/`);

export function useHasDarkOpening() {
  const pathname = useSitePath();
  return DARK_OPENINGS.includes(pathname.replace(/(.)\/$/, "$1"));
}

export function Header() {
  const pathname = useSitePath();
  const dark = useHasDarkOpening();
  const { t, navigation } = useContent();
  const { menuOpen, setMenuOpen } = useUi();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => setMenuOpen(false), [pathname, setMenuOpen]);

  const transparent = dark && !scrolled;
  const onGold = transparent && pathname.startsWith(GOLD_OPENING);
  const onDark = transparent && !onGold;

  return (
    <header
      className={cn(
        "site-header fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300",
        onDark && "on-dark border-transparent text-white",
        onGold && "border-transparent text-night",
        !transparent && "border-mist bg-white text-night",
      )}
    >
      <div className="wrap flex h-18 items-center justify-between gap-6 md:h-20">
        <AppLink href="/" aria-label={t.header.home} className="shrink-0">
          <Logo tone={onDark ? "dark" : "light"} className="h-9 md:h-10" />
        </AppLink>

        <nav aria-label={t.header.nav} className="hidden h-full xl:block">
          <ul className="flex h-full items-stretch gap-5 whitespace-nowrap min-[1360px]:gap-7">
            {navigation.map(({ label, href }) => {
              const current = isCurrent(pathname, href);
              return (
                <li key={href} className="flex">
                  <AppLink
                    href={href}
                    aria-current={current ? "page" : undefined}
                    className="group relative flex items-center text-[0.97rem] font-medium"
                  >
                    {label}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute -bottom-px left-1/2 h-4 w-[5px] -translate-x-1/2 origin-bottom rounded-full transition-transform duration-300",
                        onDark ? "bg-gold" : onGold ? "bg-night" : "bg-brand",
                        current
                          ? "scale-y-100"
                          : "scale-y-0 group-hover:scale-y-50 group-focus-visible:scale-y-50",
                      )}
                    />
                  </AppLink>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitch />
          <AppLink
            href="/rendez-vous"
            className={cn(
              buttonClass({ variant: onDark ? "gold" : "night" }),
              "hidden min-h-11 whitespace-nowrap px-5 py-2.5 text-[0.97rem] sm:inline-flex",
            )}
          >
            {t.common.book}
          </AppLink>
          <button
            type="button"
            aria-haspopup="dialog"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
            className="-mr-2.5 grid size-12 cursor-pointer place-items-center rounded-md xl:hidden"
          >
            <Menu className="size-7" strokeWidth={1.75} aria-hidden="true" />
            <span className="sr-only">{t.header.openMenu}</span>
          </button>
        </div>
      </div>

      <MobileMenu pathname={pathname} />
    </header>
  );
}

function MobileMenu({ pathname }: { pathname: string }) {
  const { menuOpen, setMenuOpen } = useUi();
  const { t, navigation, areaList } = useContent();
  const close = () => setMenuOpen(false);
  const others = navigation.filter(({ href }) => !areaList.some((area) => area.path === href));

  return (
    <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
      <SheetContent
        side="right"
        className="on-dark flex h-dvh w-full max-w-none flex-col overflow-y-auto border-0 bg-night p-0 text-white data-[state=open]:duration-300 data-[state=closed]:duration-200 sm:max-w-none [&>button]:right-3 [&>button]:top-3 [&>button]:grid [&>button]:size-12 [&>button]:place-items-center [&>button]:opacity-100 data-[state=open]:[&>button]:bg-transparent [&>button_svg]:size-7"
      >
        <SheetTitle className="sr-only">{t.header.menu}</SheetTitle>
        <SheetDescription className="sr-only">{t.header.menuDescription}</SheetDescription>
        <div className="wrap flex h-18 shrink-0 items-center">
          <Logo className="h-9" />
          <LanguageSwitch className="ml-auto mr-10" onSelect={close} />
        </div>
        <nav aria-label={t.header.mobileNav} className="wrap flex flex-1 flex-col pb-8 pt-4">
          <ul>
            {areaList.map((area) => (
              <li key={area.id} data-area={area.id} className="border-b border-white/15">
                <AppLink
                  href={area.path}
                  onClick={close}
                  aria-current={isCurrent(pathname, area.path) ? "page" : undefined}
                  className="flex items-center gap-5 py-4 font-serif text-[2.1rem] leading-tight"
                >
                  <Bars active={area.index} className="size-9" />
                  {area.name}
                </AppLink>
              </li>
            ))}
          </ul>
          <ul className="mt-6 grid grid-cols-2 gap-x-6">
            {others.map(({ label, href }) => {
              const current = isCurrent(pathname, href);
              return (
                <li key={href}>
                  <AppLink
                    href={href}
                    onClick={close}
                    aria-current={current ? "page" : undefined}
                    className="flex min-h-12 items-center gap-3 text-lg"
                  >
                    {current && (
                      <span aria-hidden="true" className="h-4 w-[5px] rounded-full bg-gold" />
                    )}
                    {label}
                  </AppLink>
                </li>
              );
            })}
          </ul>
          <AppLink
            href="/rendez-vous"
            onClick={close}
            className={cn(buttonClass({ variant: "gold" }), "mt-auto w-full")}
          >
            {t.common.book}
          </AppLink>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
