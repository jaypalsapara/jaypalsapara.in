import { Wrapper } from '@/components/wrapper';
import { PortfolioFeaturedProjects } from '@/features/sections/portfolio-featured-projects';
import { PortfolioHero } from '@/features/sections/portfolio-hero';
import {
    PortfolioSub,
    PortfolioSubExperience,
    PortfolioSubInfo,
    PortfolioSubSkills,
} from '@/features/sections/portfolio-sub';
import { PortfolioOverview } from '@/features/sections/portfolio-overview';

export default function Home() {
    return (
        <div className="divide-y">
            <PortfolioHero className="min-h-[min(calc(100svh-9rem),64rem)] border-b-0" />
            <Wrapper className="pt-0 pb-4">
                <h2 className="font-mono text-sm/normal tracking-[-0.01em] text-muted-foreground">Recent work</h2>
            </Wrapper>
            <PortfolioFeaturedProjects />
            <PortfolioOverview />
            <PortfolioSub>
                <PortfolioSubInfo />
                <PortfolioSubSkills />
            </PortfolioSub>
        </div>
    );
}
