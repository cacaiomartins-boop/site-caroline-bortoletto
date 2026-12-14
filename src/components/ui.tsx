import { useEffect, useRef, useState, type ReactNode } from "react";
import { waLink } from "../data/clinic";

export function WhatsIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.24-8.23 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.7 8.23-8.23 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.16.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.42h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.23-.16-.48-.28Z" />
    </svg>
  );
}

export function Arrow({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
      <path d="M4 12h16m0 0-6-6m6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

type BtnProps = {
  href: string;
  children: ReactNode;
  variant?: "solid" | "ghost" | "light";
  whats?: boolean;
  className?: string;
};

export function Button({ href, children, variant = "solid", whats, className = "" }: BtnProps) {
  const styles = {
    solid: "bg-olive-deep text-cream hover:bg-ink",
    light: "bg-cream text-ink hover:bg-mist",
    ghost: "border border-olive/40 text-ink hover:border-ink hover:bg-mist/60",
  }[variant];
  const ext = href.startsWith("http");
  return (
    <a
      href={href}
      {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full px-7 py-3.5 text-[0.95rem] font-medium tracking-wide transition-colors duration-300 ${styles} ${className}`}
    >
      {whats && <WhatsIcon className="h-[1.15rem] w-[1.15rem]" />}
      {children}
      {!whats && <Arrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />}
    </a>
  );
}

export function WhatsButton({
  children = "Agendar uma conversa",
  variant = "solid",
  className = "",
}: {
  children?: ReactNode;
  variant?: "solid" | "ghost" | "light";
  className?: string;
}) {
  return (
    <Button href={waLink()} variant={variant} whats className={className}>
      {children}
    </Button>
  );
}

export function Eyebrow({ children, light, as: Tag = "p" }: { children: ReactNode; light?: boolean; as?: "p" | "h2" }) {
  return (
    <Tag
      className={`flex items-center gap-3 text-[0.72rem] font-medium uppercase tracking-[0.26em] ${
        light ? "text-mist" : "text-moss"
      }`}
    >
      <span className={`h-px w-8 ${light ? "bg-mist/60" : "bg-sage-dark"}`} />
      {children}
    </Tag>
  );
}

/** Três círculos da paleta (pêssego, sálvia, oliva) */
export function Dots({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`} aria-hidden="true">
      <span className="h-2.5 w-2.5 rounded-full bg-blush" />
      <span className="h-2.5 w-2.5 rounded-full bg-sage" />
      <span className="h-2.5 w-2.5 rounded-full bg-olive" />
    </span>
  );
}

/** Ramo de folhas desenhado por código, no espírito da árvore da marca */
export function Sprig({
  className = "",
  color = "var(--color-sage-dark)",
  flip,
}: {
  className?: string;
  color?: string;
  flip?: boolean;
}) {
  const leaves: [number, number, number, number][] = [
    [60, 168, -38, 1],
    [82, 150, 40, 1.05],
    [52, 128, -42, 0.95],
    [92, 112, 44, 1],
    [58, 92, -40, 0.9],
    [96, 74, 42, 0.95],
    [74, 52, -30, 0.85],
    [88, 30, 28, 0.8],
  ];
  return (
    <svg
      viewBox="0 0 150 200"
      className={className}
      style={flip ? { transform: "scaleX(-1)" } : undefined}
      fill="none"
      aria-hidden="true"
    >
      <path d="M72 196C70 150 78 100 84 10" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
      {leaves.map(([x, y, r, s], i) => (
        <path
          key={i}
          transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}
          d="M0 0C-10 -10 -10 -28 0 -40C10 -28 10 -10 0 0Z"
          fill={color}
          fillOpacity="0.85"
        />
      ))}
    </svg>
  );
}

/** Palavras que "acendem" conforme a rolagem */
export function WordReveal({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [p, setP] = useState(0);
  const words = text.split(" ");

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setP(1);
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.88;
      const end = vh * 0.42;
      const v = (start - r.top) / (start - end + r.height);
      setP(Math.min(1, Math.max(0, v)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <span
          key={i}
          className="transition-colors duration-500"
          style={{ opacity: i / words.length < p ? 1 : 0.28 }}
        >
          {w}{" "}
        </span>
      ))}
    </p>
  );
}
