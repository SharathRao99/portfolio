/** Flat bordered panel; border brightens to the accent on hover. */
export default function GlowCard({
    children,
    className = "",
    contentClassName = "",
}: {
    children: React.ReactNode;
    className?: string;
    contentClassName?: string;
}) {
    return (
        <div
            className={`card overflow-hidden transition-colors duration-300 hover:border-accent/60 ${className}`}
        >
            <div className={contentClassName}>{children}</div>
        </div>
    );
}
