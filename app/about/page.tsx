import WorkPlaceCard from "@/components/about/WorkPlaceCard";
import AboutCard from "@/components/about/AboutCard";
import EducationCard from "@/components/about/EducationCard";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'About Me',
    description: 'Sharath B C, full-stack developer at Zibtek in Bangalore: work history, education and how I work.',
    alternates: { canonical: '/about' },
    openGraph: {
        title: 'About Me | Sharath B C',
        description: 'Discover my journey, experience, and education as a Full Stack Developer.',
    },
};

export default function About() {
    return (
        <>
            <AboutCard />
            <WorkPlaceCard />
            <EducationCard />
        </>
    )
}