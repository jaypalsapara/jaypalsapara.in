import { Wrapper } from '@/components/wrapper';
import { PortfolioAbout } from '@/features/sections/portfolio-about';
import { PortfolioFeaturedProjects } from '@/features/sections/portfolio-featured-projects';
import { PortfolioHero } from '@/features/sections/portfolio-hero';
import { PortfolioOverview } from '@/features/sections/portfolio-overview';
import { PortfolioSkills } from '@/features/sections/portfolio-skills';

export default function Home() {
    return (
        <div className="divide-y">
            <PortfolioHero className="min-h-[min(calc(100svh-6.5rem),64rem)]" />
            <PortfolioFeaturedProjects />
            <PortfolioOverview />
            <Wrapper className="flex divide-x p-0">
                <div className="w-64"></div>
                <div className="divide-y">
                    <PortfolioAbout className="border-x-0" />
                    <PortfolioSkills className="border-x-0" />
                </div>
            </Wrapper>
        </div>
    );
}
