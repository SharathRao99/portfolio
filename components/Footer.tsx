import Link from "next/link";
import StatusBar from "@/components/StatusBar";
import { personalInfo } from "@/lib/data";

export default function Footer() {
    return (
        <footer className="mt-16 border-t border-[var(--surface-border)]">
            <div className="container py-16 md:py-24">
                <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-center">
                    <div>
                        <p className="eyebrow mb-4">Get in touch</p>
                        <h2 className="max-w-2xl text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
                            Have a hard problem? Let&apos;s talk.
                        </h2>
                    </div>
                    <Link
                        href={personalInfo.contactLink}
                        className="btn-primary break-all !px-6 !py-4 font-mono !text-sm"
                    >
                        {personalInfo.email}
                    </Link>
                </div>

                <div className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-[var(--surface-border)] pt-8 font-mono text-sm text-muted">
                    <Link href={personalInfo.contactLink} className="link-underline hover:text-foreground">
                        email
                    </Link>
                    <Link
                        href="https://www.linkedin.com/in/sharath-b-c-45ba01203"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-underline hover:text-foreground"
                    >
                        linkedin
                    </Link>
                    <Link
                        href="https://github.com/SharathRao99"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-underline hover:text-foreground"
                    >
                        github
                    </Link>
                    <Link href={personalInfo.resumeLink} target="_blank" className="link-underline hover:text-foreground">
                        resume.pdf
                    </Link>
                </div>
            </div>

            <StatusBar />
        </footer>
    );
}
