import ProjectsHero from "@/components/projects/Hero";
import ProjectStructure from "@/components/projects/ProjectStructure";
import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
    title: 'Projects',
    path: '/projects',
    description: 'Explore my portfolio of projects including a donor-funded ad platform, a learning and commerce marketplace, an e-signature document platform, and personal projects in AI video generation and hiring/HR.',
    socialTitle: 'Projects | Sharath B C',
    socialDescription: 'Case studies in payments, bookings, e-signature flows and AI features, plus personal projects.',
});

import { projectsPageData } from "@/lib/data";

export default function ProjectsPage() {
    return (
        <div>
            <ProjectsHero />
            {projectsPageData.map((project, index) => (
                <ProjectStructure key={project.title} index={index} {...project} />
            ))}
            {/* breathing room so the last stacked card can scroll clear */}
            <div className="h-16 md:h-24" />
        </div>
    );
}