"use client";

import { ArrowUpRight, Command as CommandIcon, Download, Menu, X } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Monogram } from "@/components/ui/monogram";
import { SocialIcon } from "@/components/ui/social-icon";
import { mainNav, type NavItem } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { useActiveSection } from "@/hooks/use-active-section";
import { handleHashClick } from "@/components/ui/hash-link";
import { cn } from "@/lib/utils";
import { CommandPalette, openCommandPalette, type PaletteData } from "./command-palette";
import { ScrollProgress } from "./scroll-progress";
import { ThemeToggle } from "./theme-toggle";

const sectionIds = mainNav.flatMap((n) => (n.section ? [n.section] : []));

function useIsActive() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const activeSection = useActiveSection(sectionIds, onHome);
  return (item: NavItem) => {
    if (onHome) return item.section ? (activeSection ?? "home") === item.section : false;
    if (item.href === "/") return false;
    const base = item.href.split("#")[0];
    if (base && base !== "/") return pathname.startsWith(base);
    if (item.section === "projects") return pathname.startsWith("/projects");
    if (item.section === "architecture") return pathname.startsWith("/architecture");
    if (item.section === "about") return pathname.startsWith("/about");
    if (item.section === "experience") return pathname.startsWith("/experience");
    if (item.section === "contact") return pathname.startsWith("/contact");
    return false;
  };
}

export function SiteHeader(palette: PaletteData) {
  const isActive = useIsActive();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <ScrollProgress />
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="container-page pt-3">
          <nav
            aria-label="Primary"
            className={cn(
              "flex h-14 items-center gap-2 rounded-2xl pr-2 pl-2.5 glass transition-[box-shadow,background-color] duration-300",
              scrolled ? "shadow-float" : "shadow-none",
            )}
          >
            <Link
              href="/"
              onClick={(e) => handleHashClick(e, "/")}
              className="group flex items-center gap-2.5 rounded-xl pr-2"
              aria-label={`${siteConfig.name} — home`}
            >
              <Monogram
                className="size-9 transition-transform duration-500 group-hover:rotate-[-8deg]"
                title=""
              />
              <span className="hidden flex-col leading-none sm:flex xl:hidden 2xl:flex">
                <span className="font-display text-[0.95rem] font-semibold tracking-tight">
                  {siteConfig.shortName}
                </span>
                <span className="mt-1 font-mono text-[0.62rem] tracking-[0.16em] text-subtle uppercase">
                  {siteConfig.role}
                </span>
              </span>
            </Link>

            <ul className="mx-auto hidden items-center xl:flex">
              {mainNav.map((item) => {
                const active = isActive(item);
                return (
                  <li key={item.href} className="relative">
                    <Link
                      href={item.href}
                      onClick={(e) => handleHashClick(e, item.href)}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative z-10 block rounded-lg px-2.5 py-1.5 text-[0.8rem] font-medium transition-colors",
                        active ? "text-fg" : "text-muted hover:text-fg",
                      )}
                    >
                      {item.label}
                    </Link>
                    {active && (
                      <motion.span
                        layoutId="nav-active"
                        aria-hidden
                        className="absolute inset-0 rounded-lg border border-border-strong bg-card-2"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                  </li>
                );
              })}
            </ul>

            <div className="ml-auto flex items-center gap-1 xl:ml-0">
              <button
                type="button"
                onClick={openCommandPalette}
                className="hidden h-9 items-center gap-2 rounded-full border border-border px-3 text-xs text-muted transition-colors hover:border-border-strong hover:text-fg md:inline-flex"
                aria-label="Open command palette (Ctrl or Cmd + K)"
              >
                <CommandIcon className="size-3.5" />
                <span className="font-mono">K</span>
              </button>
              <ThemeToggle />
              <Button asChild size="sm" className="ml-1 hidden md:inline-flex">
                <a href={siteConfig.resume.href} download={siteConfig.resume.fileName}>
                  <Download /> Résumé
                </a>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="xl:hidden"
                aria-label="Open menu"
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen(true)}
                data-testid="mobile-menu-button"
              >
                <Menu />
              </Button>
            </div>
          </nav>
        </div>
      </header>

      <Dialog open={menuOpen} onOpenChange={setMenuOpen}>
        <DialogContent
          className="top-3 max-w-[calc(100%-1.5rem)] p-0 sm:max-w-md"
          aria-describedby="mobile-nav-desc"
        >
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <DialogTitle className="flex items-center gap-2.5 font-display text-base font-semibold">
              <Monogram className="size-8" title="" /> Menu
            </DialogTitle>
            <DialogDescription id="mobile-nav-desc" className="sr-only">
              Site navigation
            </DialogDescription>
            <DialogClose asChild>
              <Button variant="ghost" size="icon" aria-label="Close menu">
                <X />
              </Button>
            </DialogClose>
          </div>
          <nav aria-label="Mobile" className="max-h-[70vh] overflow-y-auto p-2" data-lenis-prevent>
            <ul className="grid grid-cols-2 gap-1">
              {mainNav.map((item, i) => (
                <motion.li
                  key={item.href}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.03 * i, duration: 0.35 }}
                >
                  <Link
                    href={item.href}
                    onClick={(e) => {
                      handleHashClick(e, item.href);
                      setMenuOpen(false);
                    }}
                    className={cn(
                      "flex items-center justify-between rounded-xl px-3.5 py-3 text-[0.95rem] transition-colors hover:bg-card-2",
                      isActive(item) ? "bg-card-2 text-fg" : "text-muted",
                    )}
                  >
                    {item.label}
                    <ArrowUpRight className="size-3.5 opacity-40" />
                  </Link>
                </motion.li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-2 border-t border-border p-3">
            <Button asChild className="flex-1">
              <a href={siteConfig.resume.href} download={siteConfig.resume.fileName}>
                <Download /> Download résumé
              </a>
            </Button>
            {siteConfig.socials
              .filter((s) => s.id !== "email")
              .map((s) => (
                <Button key={s.id} asChild variant="outline" size="icon">
                  <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                    <SocialIcon id={s.id} />
                  </a>
                </Button>
              ))}
          </div>
        </DialogContent>
      </Dialog>

      <CommandPalette {...palette} />
    </>
  );
}
