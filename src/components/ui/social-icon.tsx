import { Mail } from "lucide-react";
import { brandPaths } from "@/lib/brand-icons";
import { cn } from "@/lib/utils";
import type { SocialId } from "@/types";

export function SocialIcon({ id, className }: { id: SocialId; className?: string }) {
  if (id === "email") return <Mail className={className} aria-hidden />;
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={cn("size-4 shrink-0", className)}>
      <path d={brandPaths[id]} />
    </svg>
  );
}
