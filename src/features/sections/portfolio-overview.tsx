import { wrapperVariant } from '@/components/wrapper';
import { cn } from 'cn';

interface Props {
    className?: string;
}

function PortfolioOverview({ className }: Props) {
    return (
        <section className={cn(wrapperVariant({ className: 'grid grid-cols-4 p-0' }), className)}>
            <OverviewCard />
            <OverviewCard />
            <OverviewCard />
            <OverviewCard />
        </section>
    );
}

function OverviewCard() {
    return (
        <div className="space-y-2 p-8 py-12 text-center">
            <p className="text-2xl font-medium tracking-[-0.04em]">100%</p>
            <p className="font-mono text-sm tracking-[-0.01em] text-muted-foreground">Job Success Score</p>
        </div>
    );
}

export { PortfolioOverview };
