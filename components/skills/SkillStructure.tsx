import Image from "next/image";
import Reveal from "@/components/motion/Reveal";
import GlowCard from "@/components/motion/GlowCard";

type SkillSet = {
    name: string;
    /** Omit when there is no icon; a monogram is shown instead. */
    image?: string;
    /** Monogram text when there is no image (defaults to the first letters of the name). */
    mark?: string;
    /** 0-100 self-rating; shown as a tier, not a percentage. */
    rating: number;
};

const TIERS = [
    { min: 85, label: "Daily", level: 3 },
    { min: 75, label: "Comfortable", level: 2 },
    { min: 0, label: "Familiar", level: 1 },
] as const;

const tierFor = (rating: number) => TIERS.find((t) => rating >= t.min)!;

export default function SkillsStructure({ title, skillSets }: { title: string; skillSets: SkillSet[] }) {
    return (
        <Reveal className="py-4 md:py-5">
            <div className="container">
                <GlowCard contentClassName="p-6 md:p-8">
                    <h2 className="mb-6 flex items-center gap-4 text-lg font-bold tracking-tight md:text-xl">
                        <span className="h-px w-8 bg-accent" />
                        {title}
                    </h2>

                    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {skillSets.map((skill) => {
                            const tier = tierFor(skill.rating);
                            return (
                                <li
                                    key={skill.name}
                                    className="flex items-center gap-4 rounded-xl border border-[var(--surface-border)] bg-[var(--surface-2)] p-3.5"
                                >
                                    {/* light tile so dark logos stay visible on the dark theme */}
                                    <span
                                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${
                                            skill.image ? "bg-white" : "bg-[var(--background)]"
                                        }`}
                                    >
                                        {skill.image ? (
                                            <Image
                                                src={skill.image}
                                                alt=""
                                                width={28}
                                                height={28}
                                                className="h-7 w-7 object-contain"
                                            />
                                        ) : (
                                            <span aria-hidden className="font-mono text-sm font-bold text-accent">
                                                {skill.mark ?? skill.name.slice(0, 2)}
                                            </span>
                                        )}
                                    </span>
                                    <span className="min-w-0">
                                        <span className="block truncate text-sm font-semibold">{skill.name}</span>
                                        <span className="mt-1 flex items-center gap-2 font-mono text-xs text-muted">
                                            <span aria-hidden className="flex gap-0.5">
                                                {[1, 2, 3].map((n) => (
                                                    <span
                                                        key={n}
                                                        className={`h-1.5 w-4 rounded-full ${
                                                            n <= tier.level ? "bg-accent" : "bg-[var(--surface-border)]"
                                                        }`}
                                                    />
                                                ))}
                                            </span>
                                            {tier.label}
                                        </span>
                                    </span>
                                </li>
                            );
                        })}
                    </ul>
                </GlowCard>
            </div>
        </Reveal>
    );
}
