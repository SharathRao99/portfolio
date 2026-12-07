import Link from "next/link";

/**
 * CTA button. Kept under its old name so existing imports work; the
 * magnetic pull and shimmer are gone in favour of a flat, fast hover.
 */
export default function MagneticButton({
    href,
    children,
    variant = "primary",
    className = "",
    external = false,
    download = false,
}: {
    href: string;
    children: React.ReactNode;
    variant?: "primary" | "ghost";
    className?: string;
    external?: boolean;
    download?: boolean;
}) {
    return (
        <Link
            href={href}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            {...(download ? { download: true } : {})}
            className={`group ${variant === "primary" ? "btn-primary" : "btn-ghost"} ${className}`}
        >
            {children}
            <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-1">
                →
            </span>
        </Link>
    );
}
