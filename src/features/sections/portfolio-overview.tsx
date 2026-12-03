import { Icon } from '@/components/ui/icon';
import { wrapperVariant } from '@/components/wrapper';
import { cn } from 'cn';
import { Check, Crown } from 'lucide-react';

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
        <div className="group/overview flex flex-col items-center space-y-2 p-8 py-12 text-center">
            <span className="grid size-10 place-content-center rounded-md bg-brand/10 grayscale group-hover/overview:grayscale-0">
                <Icon node={Crown} className="size-5 text-brand" />
            </span>
            <p className="text-sm tracking-[-0.01em] text-muted-foreground">
                <span className="font-medium text-foreground">100%</span> Job Success Score
            </p>
        </div>
    );
}

export { PortfolioOverview };
