"use client";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

/** As the section scrolls out, its content drifts up and fades (opacity + transform only). */
export default function ScrollFade({ children, className = "" }: { children: React.ReactNode; className?: string }) {
    const ref = useRef<HTMLDivElement>(null);
    const reduced = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
    const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.1]);
    const y = useTransform(scrollYProgress, [0, 1], [0, -70]);

    if (reduced) return <div className={className}>{children}</div>;
    return (
        <motion.div ref={ref} style={{ opacity, y }} className={className}>
            {children}
        </motion.div>
    );
}
