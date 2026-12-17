import { HeadingText, Text } from '@/components/typography';
import { wrapperVariant } from '@/components/wrapper';
import { cn } from 'cn';
import {
    BriefcaseBusiness,
    CircleCheck,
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
        value: '12,500+',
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
        <section className={cn('divide-y', className)}>
            <div className={cn(wrapperVariant({ className: 'pt-20' }))}>
                <HeadingText className="max-w-[65ch]">Numbers that reflect trust and success.</HeadingText>
                <Text className="max-w-[65ch]" tone={'muted-light'}>
                    A reflection of the experience, dedication, and meaningful results built throughout my journey as a
                    full-stack developer. Every milestone represents progress, successful collaborations, and trust
                    earned along the way.
                </Text>
            </div>
            <div className={cn(wrapperVariant({ className: 'grid grid-cols-6 divide-x p-0' }))}>
                {overview.map((item) => (
                    <OverviewCard key={`overview-${item.label}`} overview={item} />
                ))}
            </div>
        </section>
    );
}

function OverviewCard({ overview }: { overview: OverviewProps }) {
    return (
        <div className="group/overview flex flex-col items-center justify-center gap-0 px-8 py-10 text-center">
            {/* <span className="grid size-10 place-content-center rounded-md grayscale group-hover/overview:grayscale-0">
                <Icon node={overview.icon} className="size-6 stroke-[1.5] text-brand" />
            </span> */}
            <Text size={'h3'}>{overview.value}</Text>
            <Text tone={'muted-light'}>{overview.label}</Text>
        </div>
    );
}

export { PortfolioOverview };
