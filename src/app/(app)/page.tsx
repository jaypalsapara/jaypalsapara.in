import { PortfolioFeaturedProjects } from '@/features/sections/portfolio-featured-projects';
import { PortfolioHero } from '@/features/sections/portfolio-hero';
import { PortfolioOverview } from '@/features/sections/portfolio-overview';

export default function Home() {
    return (
        <div className="divide-y">
            <PortfolioHero className="min-h-[min(calc(100svh-7.5rem),64rem)]" />
            <PortfolioFeaturedProjects />
            <PortfolioOverview />
        </div>
    );
}
