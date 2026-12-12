
import Hero from "@/components/Hero";
import SkillsCard from "@/components/skills/SkillsCard";
import ProjectCard from "@/components/projects/ProjectCard";
import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  path: '/',
  description: 'Sharath B C, full-stack developer in Bangalore. Three years shipping payments, multi-tenant access, e-signature flows and AI features with React, Next.js, Node and Python.',
  socialTitle: 'Sharath B C | Full Stack Developer',
  socialDescription: 'Case studies in payments, bookings, e-signature flows and AI features, plus personal projects.',
});

export default function Home() {
  return (
    <>
      <Hero />
      <SkillsCard />
      <ProjectCard />
    </>
  );
}