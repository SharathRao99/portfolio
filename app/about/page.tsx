import WorkPlaceCard from "@/components/about/WorkPlaceCard";
import AboutCard from "@/components/about/AboutCard";
import EducationCard from "@/components/about/EducationCard";
import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
    title: 'About Me',
    path: '/about',
    description: 'Sharath B C, full-stack developer at Zibtek in Bangalore: work history, education and how I work.',
    socialTitle: 'About Me | Sharath B C',
});

export default function About() {
    return (
        <>
            <AboutCard />
            <WorkPlaceCard />
            <EducationCard />
        </>
    )
}