"use client";
import { useEffect, useLayoutEffect, useRef } from "react";
import { scrollToTargetImmediate, scrollToTopImmediate } from "@/components/motion/SmoothScroll";

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;
import { usePathname, useRouter } from "next/navigation";

/**
 * Gives route changes an exit as well as an entrance: the current page fades
 * and lifts out (160ms), then the router navigates and the new page's
 * `enter-page` animation plays. Only plain same-origin link clicks are
 * intercepted; modified clicks, new tabs, downloads, hash-only links and
 * reduced-motion users keep the default behaviour.
 */
export default function RouteTransition() {
    const router = useRouter();
    const pathname = usePathname();

    const first = useRef(true);

    // Every route change starts at the top (forward, back and forward again).
    // Done before paint so the new page never shows at the old scroll offset.
    useIsoLayoutEffect(() => {
        document.documentElement.classList.remove("page-leaving");
        if (first.current) {
            first.current = false;
            return;
        }
        const id = decodeURIComponent(window.location.hash.slice(1));
        if (!id) {
            scrollToTopImmediate();
            return;
        }
        // a link such as /projects#zack-academy opens on that case study
        const raf = requestAnimationFrame(() => {
            const el = document.getElementById(id);
            if (el) scrollToTargetImmediate(el);
        });
        return () => cancelAnimationFrame(raf);
    }, [pathname]);

    useEffect(() => {
        // we own scroll position; the browser's restoration fights Lenis
        if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    }, []);

    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        const onClick = (e: MouseEvent) => {
            if (e.defaultPrevented || e.button !== 0) return;
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            const a = (e.target as Element | null)?.closest?.("a");
            if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;

            const url = new URL(a.href, window.location.href);
            if (url.origin !== window.location.origin) return;
            if (url.pathname === window.location.pathname) return;
            if (/\.\w+$/.test(url.pathname)) return; // files such as the résumé PDF

            e.preventDefault();
            e.stopPropagation(); // capture phase: keeps next/link from navigating a second time
            const root = document.documentElement;
            root.classList.add("page-leaving");
            window.setTimeout(() => router.push(url.pathname + url.search + url.hash), 160);
            window.setTimeout(() => root.classList.remove("page-leaving"), 1500); // safety net
        };

        document.addEventListener("click", onClick, true);
        return () => document.removeEventListener("click", onClick, true);
    }, [router]);

    return null;
}
