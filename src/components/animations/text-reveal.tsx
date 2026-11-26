"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

/** Word-by-word reveal for section headings. */
export function TextReveal({
  text,
  className,
  as = "h2",
  id,
}: {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p";
  id?: string;
}) {
  const Comp = motion[as];
  const words = text.split(" ");
  return (
    <Comp
      id={id}
      data-reveal
      className={cn(className)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.045 } } }}
      aria-label={text}
    >
      {words.map((w, i) => (
        <motion.span
          key={`${w}-${i}`}
          aria-hidden
          className="inline-block"
          variants={{
            hidden: { opacity: 0, y: "0.4em", filter: "blur(8px)" },
            show: {
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
              transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
            },
          }}
        >
          {w}
          {i < words.length - 1 ? " " : ""}
        </motion.span>
      ))}
    </Comp>
  );
}
