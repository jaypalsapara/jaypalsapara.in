import { Icon } from '@/components/ui/icon';
import { wrapperVariant } from '@/components/wrapper';
import { cn } from 'cn';
import {
    BriefcaseBusiness,
    CheckCheck,
    CircleCheck,
    Crown,
    FaceSlightlySmiling,
    LucideIcon,
    PackageCheck,
    Star,
    Users,
} from 'lucide-react';

interface Props {
    className?: string;
}

type OverviewProps = {
    label: string;
    value: string;
    icon: LucideIcon;
};

const overview: OverviewProps[] = [
    {
        label: 'Projects shipped',
        value: '6',
        icon: PackageCheck,
    },
    {
        label: 'People use',
        value: '7,500+',
        icon: Users,
    },
    {
        label: 'Happy clients',
        value: '5',
        icon: FaceSlightlySmiling,
    },

    {
        label: 'Sucess score',
        value: '100%',
        icon: CircleCheck,
    },
    {
        label: 'Avg. rating',
        value: '4.9',
        icon: Star,
    },
    {
        label: 'Years experince',
        value: '4',
        icon: BriefcaseBusiness,
    },
];

function PortfolioOverview({ className }: Props) {
    return (
        <section className={cn(wrapperVariant({ className: 'grid grid-cols-6 p-0' }), className)}>
            {overview.map((item) => (
                <OverviewCard key={`overview-${item.label}`} overview={item} />
            ))}
        </section>
    );
}

function OverviewCard({ overview }: { overview: OverviewProps }) {
    return (
        <div className="group/overview flex flex-col items-center gap-1 space-y-2 p-8 py-12 text-center">
            <span className="grid size-10 place-content-center rounded-md border grayscale group-hover/overview:grayscale-0">
                <Icon node={overview.icon} className="size-6 stroke-[1.5] text-brand" />
            </span>
            <p className="text-sm tracking-[-0.01em] text-muted-foreground">
                <span className="font-medium text-foreground">{overview.value}</span> {overview.label}
            </p>
        </div>
    );
}

export { PortfolioOverview };
