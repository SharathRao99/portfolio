"use client";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/motion/AnimatedSection";
import RevealText from "@/components/motion/RevealText";
import GhostWord from "@/components/motion/GhostWord";

const paragraphOne =
    "I'm a full-stack developer with 3+ years of experience, currently at Zibtek in Bangalore. I work across React, Next.js, Node.js and Python, mostly on payments and bookings, multi-tenant platforms with role-based access, e-signature workflows and AI features.";

const paragraphTwo =
    "I like finding the bug underneath the bug: a checkout total that lived in localStorage, or a signing flow broken by a frontend and backend contract mismatch. I fix it at the layer where it belongs, put tests around the risky parts, and on team projects I'm clear about what I own.";

const paragraphThree =
    "I use AI tools every day: Claude and Cursor for daily work, with Antigravity and Codex only occasionally. My workflow is to clarify and plan first, then implement, then verify with automated and manual testing. I review every change myself and stay accountable for what ships.";

export default function AboutCard() {
    return (
        <AnimatedSection className="relative py-10 md:py-16">
            <GhostWord word="About" />
            <div className="container">
                <p className="eyebrow mb-5">About me</p>
                <RevealText
                    as="h1"
                    text="I fix problems at the layer where they actually live."
                    className="max-w-4xl text-4xl font-bold leading-[1.08] tracking-tight md:text-6xl"
                />

                <div className="mt-12 grid gap-8 md:grid-cols-2 md:gap-14">
                    <RevealText
                        as="p"
                        text={paragraphOne}
                        stagger={0.012}
                        className="text-lg font-medium leading-relaxed md:text-xl"
                    />
                    <motion.p
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ delay: 0.4, duration: 0.7 }}
                        // same size as the lead paragraph; hierarchy comes from colour and weight, not a size mismatch
                        className="text-lg leading-relaxed text-muted md:text-xl"
                    >
                        {paragraphTwo}
                    </motion.p>
                </div>
                <motion.p
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ delay: 0.2, duration: 0.7 }}
                    className="mt-10 max-w-3xl border-l-2 border-accent pl-5 text-base leading-relaxed text-muted md:text-lg"
                >
                    {paragraphThree}
                </motion.p>
            </div>
        </AnimatedSection>
    );
}
