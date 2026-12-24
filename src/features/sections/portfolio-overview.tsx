import Odometer from '@/components/odometer';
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
    value: number;
    icon: LucideIcon;
    prefix: string;
    suffix: string;
};

const overview: OverviewProps[] = [
    {
        label: 'Projects shipped',
        value: 6,
        icon: PackageCheck,
        prefix: '',
        suffix: '',
    },
    {
        label: 'People use',
        value: 12_500,
        icon: Users,
        prefix: '',
        suffix: '+',
    },
    {
        label: 'Happy clients',
        value: 5,
        icon: FaceSlightlySmiling,
        prefix: '',
        suffix: '',
    },

    {
        label: 'Sucess score',
        value: 100,
        icon: CircleCheck,
        prefix: '',
        suffix: '%',
    },
    {
        label: 'Avg. rating',
        value: 4.9,
        icon: Star,
        prefix: '',
        suffix: '',
    },
    {
        label: 'Years experince',
        value: 4,
        icon: BriefcaseBusiness,
        prefix: '',
        suffix: '',
    },
];

function PortfolioOverview({ className }: Props) {
    return (
        <section className={cn(wrapperVariant({ className: 'divide-y p-0 border-x-0' }), className)}>
            <div className={cn(wrapperVariant({ className: 'pt-20 pb-10' }))}>
                <HeadingText className="max-w-[45ch]">Numbers that reflect trust and success.</HeadingText>
                <Text className="max-w-[65ch]" tone={'muted-light'}>
                    A reflection of the experience, dedication, and meaningful results built throughout his journey as a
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
            <Text size={'h3'} className="mb-0">
                {overview.prefix}
                {new Intl.NumberFormat('en-IN').format(overview.value)}
                {overview.suffix}
            </Text>
            <Text tone={'muted-light'}>{overview.label}</Text>
        </div>
    );
}

export { PortfolioOverview };
