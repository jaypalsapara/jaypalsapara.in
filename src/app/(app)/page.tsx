import { PortfolioHero } from '@/features/sections/portfolio-hero';

export default function Home() {
    return (
        <div className="divide-y">
            <PortfolioHero className="min-h-[min(calc(100svh-7.5rem),64rem)]" />
        </div>
    );
}
