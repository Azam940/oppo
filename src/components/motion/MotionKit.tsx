import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

export function cn(...xs: Array<string | false | null | undefined>) {
  return xs.filter(Boolean).join(" ");
}

/** OPPOga o‘xshash yumshoq easing */
export const EASE = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  children,
  className,
  delay = 0,
  y = 18,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={reduce ? {} : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

export function Stagger({
  children,
  className,
  delayChildren = 0.05,
  staggerChildren = 0.06,
}: {
  children: React.ReactNode;
  className?: string;
  delayChildren?: number;
  staggerChildren?: number;
}) {
  const reduce = useReducedMotion();
  const variants = useMemo(
    () => ({
      hidden: { opacity: 0 },
      show: {
        opacity: 1,
        transition: reduce
          ? { duration: 0 }
          : { delayChildren, staggerChildren },
      },
    }),
    [delayChildren, staggerChildren, reduce]
  );

  return (
    <motion.div
      className={className}
      variants={variants}
      initial={reduce ? "show" : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
    >
      {children}
    </motion.div>
  );
}

export function Item({
  children,
  className,
  y = 14,
}: {
  children: React.ReactNode;
  className?: string;
  y?: number;
}) {
  const reduce = useReducedMotion();
  const variants = useMemo(
    () => ({
      hidden: reduce ? { opacity: 1, y: 0 } : { opacity: 0, y },
      show: reduce
        ? { opacity: 1, y: 0 }
        : { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE } },
    }),
    [reduce, y]
  );

  return (
    <motion.div className={className} variants={variants}>
      {children}
    </motion.div>
  );
}

/** Card hover micro-interaction */
export function HoverCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      whileHover={
        reduce
          ? undefined
          : {
              y: -4,
              scale: 1.01,
              transition: { duration: 0.25, ease: EASE },
            }
      }
      whileTap={reduce ? undefined : { scale: 0.995 }}
    >
      {children}
    </motion.div>
  );
}

/** “Slow float” background glow */
export function Float({
  children,
  className,
  amp = 14,
  dur = 7,
}: {
  children: React.ReactNode;
  className?: string;
  amp?: number;
  dur?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      animate={
        reduce
          ? undefined
          : { y: [0, -amp, 0], x: [0, amp * 0.35, 0] }
      }
      transition={
        reduce
          ? undefined
          : { duration: dur, repeat: Infinity, ease: "easeInOut" }
      }
    >
      {children}
    </motion.div>
  );
}

/** Number count-up (in-view) */
export function CountUp({
  to,
  suffix = "",
}: {
  to: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  const [v, setV] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setV(to);
      return;
    }
    const dur = 900;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const next = Math.round(to * (1 - Math.pow(1 - p, 3)));
      setV(next);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduce, to]);

  return (
    <span ref={ref}>
      {v.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

/** Progress bar fill (in-view) */
export function Progress({
  pct,
  label,
}: {
  pct: number;
  label: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduce = useReducedMotion();

  return (
    <div ref={ref}>
      <div className="flex items-center justify-between text-xs text-white/60">
        <span>{label}</span>
        <span>{pct}%</span>
      </div>
      <div className="mt-2 h-2 rounded-full bg-white/10 overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-[#7BBCFE] to-[#B8A9FE]"
          initial={reduce ? false : { width: 0 }}
          animate={
            reduce ? { width: `${pct}%` } : { width: inView ? `${pct}%` : "0%" }
          }
          transition={{ duration: 0.9, ease: EASE }}
        />
      </div>
    </div>
  );
}