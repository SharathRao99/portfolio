/**
 * Static backdrop: a faint dot grid with one soft accent glow at the top.
 * Pure CSS on a server component — no WebGL, no listeners, no JS cost.
 */
export default function BackgroundAnimation() {
    return (
        <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
            <div
                className="absolute inset-0 opacity-60"
                style={{
                    backgroundImage:
                        "radial-gradient(circle, var(--surface-border) 1px, transparent 1px)",
                    backgroundSize: "28px 28px",
                    maskImage: "radial-gradient(ellipse 80% 60% at 50% 0%, #000 30%, transparent 75%)",
                    WebkitMaskImage: "radial-gradient(ellipse 80% 60% at 50% 0%, #000 30%, transparent 75%)",
                }}
            />
            <div
                className="absolute inset-x-0 top-0 h-[420px]"
                style={{ background: "radial-gradient(ellipse 50% 100% at 50% 0%, var(--glow-2), transparent 70%)" }}
            />
        </div>
    );
}
