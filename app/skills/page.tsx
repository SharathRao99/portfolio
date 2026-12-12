import SkillsHero from "@/components/skills/Hero";
import SkillsStructure from "@/components/skills/SkillStructure";
import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
    title: 'Skills',
    path: '/skills',
    description: 'The stack Sharath B C works in: React, Next.js, Node.js, TypeScript and Python, plus state management, AI integrations, testing, databases and AWS.',
    socialTitle: 'Skills | Sharath B C',
});

import { skillsPageData } from "@/lib/data";

export default function SkillsPage() {
    return (
        <div>
            <SkillsHero />
            {skillsPageData.map((data, index) => (
                <div key={index} >
                    <SkillsStructure title={data.title} skillSets={data.skillSets} />
                </div>
            ))}
        </div>
    )
}