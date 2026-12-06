import AnimatedSection from "@/components/motion/AnimatedSection";
import RevealText from "@/components/motion/RevealText";
import GhostWord from "@/components/motion/GhostWord";

export default function SkillsHero() {
    return (
        <AnimatedSection className="relative py-10 md:py-16">
            <GhostWord word="Skills" />
            <div className="container">
                <p className="eyebrow mb-5">Skills</p>
                <RevealText
                    as="h1"
                    text="Skills, by how I use them"
                    className="max-w-3xl text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl"
                />
                <p className="mt-8 max-w-3xl text-base leading-relaxed text-muted md:text-lg">
                    <span className="font-semibold text-foreground">Daily</span> is what I ship with every week.{" "}
                    <span className="font-semibold text-foreground">Comfortable</span> is what I&apos;ve shipped with and can pick up fast.{" "}
                    <span className="font-semibold text-foreground">Familiar</span> is used on real work, but not my first reach.
                </p>
            </div>
        </AnimatedSection>
    );
}
