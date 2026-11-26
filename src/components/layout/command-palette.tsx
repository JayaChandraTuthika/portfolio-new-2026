"use client";

import { Command } from "cmdk";
import {
  ArrowRight,
  BookOpen,
  Check,
  Copy,
  FileDown,
  FolderGit2,
  Hash,
  Laptop,
  Moon,
  Search,
  Sun,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { useCallback, useEffect, useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { SocialIcon } from "@/components/ui/social-icon";
import { mainNav, pages } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { scrollToTarget } from "@/lib/scroll";

export const OPEN_PALETTE_EVENT = "open-command-palette";

export function openCommandPalette() {
  window.dispatchEvent(new Event(OPEN_PALETTE_EVENT));
}

export interface PaletteData {
  projects: { slug: string; title: string; category: string }[];
  posts: { slug: string; title: string }[];
}

const itemClass =
  "group flex cursor-pointer select-none items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted outline-none data-[selected=true]:bg-card-2 data-[selected=true]:text-fg [&_svg]:size-4 [&_svg]:shrink-0";
const groupClass =
  "px-2 pb-1 [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pb-1.5 [&_[cmdk-group-heading]]:pt-3 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[0.68rem] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.14em] [&_[cmdk-group-heading]]:text-subtle";

export function CommandPalette({ projects, posts }: PaletteData) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const router = useRouter();
  const { setTheme } = useTheme();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_PALETTE_EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_PALETTE_EVENT, onOpen);
    };
  }, []);

  const run = useCallback((fn: () => void) => {
    setOpen(false);
    // Let the dialog close (and restore focus) before navigating/scrolling.
    window.setTimeout(fn, 60);
  }, []);

  const go = useCallback(
    (href: string) => {
      const [path, hash] = href.split("#");
      if (hash && (path === "" || path === "/") && window.location.pathname === "/") {
        scrollToTarget(`#${hash}`);
        history.replaceState(null, "", `/#${hash}`);
      } else if (href === "/" && window.location.pathname === "/") {
        scrollToTarget(0, 0);
      } else {
        router.push(href);
      }
    },
    [router],
  );

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-2xl p-0" aria-describedby="cmdk-desc">
        <DialogTitle className="sr-only">Command palette</DialogTitle>
        <DialogDescription id="cmdk-desc" className="sr-only">
          Search sections, projects and articles, open links or change the theme.
        </DialogDescription>
        <Command label="Command palette" className="flex max-h-[min(70vh,560px)] flex-col" loop>
          <div className="flex items-center gap-3 border-b border-border px-4">
            <Search className="size-4 text-subtle" aria-hidden />
            <Command.Input
              autoFocus
              placeholder="Search sections, projects, articles…"
              className="h-14 flex-1 bg-transparent text-[0.95rem] text-fg outline-none placeholder:text-subtle"
            />
            <kbd className="rounded-md border border-border bg-card-2 px-1.5 py-0.5 font-mono text-[0.65rem] text-subtle">
              ESC
            </kbd>
          </div>
          <Command.List className="overflow-y-auto overscroll-contain pb-2" data-lenis-prevent>
            <Command.Empty className="px-4 py-10 text-center text-sm text-muted">No results.</Command.Empty>

            <Command.Group heading="Navigate" className={groupClass}>
              {mainNav.map((item) => (
                <Command.Item
                  key={item.href}
                  value={`section ${item.label}`}
                  onSelect={() => run(() => go(item.href))}
                  className={itemClass}
                >
                  <Hash /> {item.label}
                  <ArrowRight className="ml-auto opacity-0 transition-opacity group-data-[selected=true]:opacity-100" />
                </Command.Item>
              ))}
              {pages
                .filter((p) => !mainNav.some((m) => m.href === p.href))
                .map((p) => (
                  <Command.Item
                    key={p.href}
                    value={`page ${p.label}`}
                    onSelect={() => run(() => go(p.href))}
                    className={itemClass}
                  >
                    <ArrowRight /> {p.label}
                  </Command.Item>
                ))}
            </Command.Group>

            <Command.Group heading="Projects" className={groupClass}>
              {projects.map((p) => (
                <Command.Item
                  key={p.slug}
                  value={`project ${p.title} ${p.category}`}
                  onSelect={() => run(() => go(`/projects/${p.slug}`))}
                  className={itemClass}
                >
                  <FolderGit2 /> {p.title}
                  <span className="ml-auto font-mono text-[0.7rem] text-subtle">{p.category}</span>
                </Command.Item>
              ))}
            </Command.Group>

            {posts.length > 0 && (
              <Command.Group heading="Articles" className={groupClass}>
                {posts.map((p) => (
                  <Command.Item
                    key={p.slug}
                    value={`article ${p.title}`}
                    onSelect={() => run(() => go(`/blog/${p.slug}`))}
                    className={itemClass}
                  >
                    <BookOpen /> <span className="truncate">{p.title}</span>
                  </Command.Item>
                ))}
              </Command.Group>
            )}

            <Command.Group heading="Links" className={groupClass}>
              <Command.Item
                value="download resume cv"
                onSelect={() =>
                  run(() => {
                    const a = document.createElement("a");
                    a.href = siteConfig.resume.href;
                    a.download = siteConfig.resume.fileName;
                    a.click();
                  })
                }
                className={itemClass}
              >
                <FileDown /> Download résumé
              </Command.Item>
              {siteConfig.socials
                .filter((s) => s.id !== "email")
                .map((s) => (
                  <Command.Item
                    key={s.id}
                    value={`open ${s.label}`}
                    onSelect={() => run(() => window.open(s.href, "_blank", "noopener,noreferrer"))}
                    className={itemClass}
                  >
                    <SocialIcon id={s.id} className="size-4" /> {s.label}
                    <span className="ml-auto font-mono text-[0.7rem] text-subtle">{s.handle}</span>
                  </Command.Item>
                ))}
              <Command.Item
                value="copy email address"
                onSelect={async () => {
                  try {
                    await navigator.clipboard.writeText(siteConfig.email);
                    setCopied(true);
                    window.setTimeout(() => setCopied(false), 1600);
                  } catch {
                    window.location.href = `mailto:${siteConfig.email}`;
                  }
                }}
                className={itemClass}
              >
                {copied ? <Check className="text-success-text" /> : <Copy />}{" "}
                {copied ? "Copied!" : "Copy email address"}
                <span className="ml-auto font-mono text-[0.7rem] text-subtle">{siteConfig.email}</span>
              </Command.Item>
            </Command.Group>

            <Command.Group heading="Theme" className={groupClass}>
              <Command.Item
                value="theme light"
                onSelect={() => run(() => setTheme("light"))}
                className={itemClass}
              >
                <Sun /> Light
              </Command.Item>
              <Command.Item
                value="theme dark"
                onSelect={() => run(() => setTheme("dark"))}
                className={itemClass}
              >
                <Moon /> Dark
              </Command.Item>
              <Command.Item
                value="theme system"
                onSelect={() => run(() => setTheme("system"))}
                className={itemClass}
              >
                <Laptop /> System
              </Command.Item>
            </Command.Group>
          </Command.List>
          <div className="flex items-center justify-between border-t border-border px-4 py-2.5 font-mono text-[0.68rem] text-subtle">
            <span>↑↓ navigate · ↵ select</span>
            <span>⌘K / Ctrl K</span>
          </div>
        </Command>
      </DialogContent>
    </Dialog>
  );
}
