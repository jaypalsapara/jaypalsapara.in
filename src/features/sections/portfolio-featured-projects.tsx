import { getCldImageUrl } from 'next-cloudinary';
import { Noise } from '@/components/noise';
import { buttonVariants } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { wrapperVariant } from '@/components/wrapper';
import { cn } from 'cn';
import { ArrowRight, Globe, Lock } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { Text, TitleText } from '@/components/typography';

interface Props {
    className?: string;
}

function PortfolioFeaturedProjects({ className }: Props) {
    return (
        <section className={cn(wrapperVariant({ className: 'p-0 grid grid-cols-3 divide-x' }), className)}>
            <FeaturedProjectCard
                title="Bet Fqri"
                description="Developed a comprehensive Admin Panel and CMS for managing a spiritual content platform."
                href=""
                image={getCldImageUrl({
                    width: 1920,
                    height: 1080,
                    src: 'images/projects/bet-fqri/thumbnail-cover',
                })}
                live="https://bet-fqri.com/"
            />
            <FeaturedProjectCard
                title="Yellow Pages California"
                description="Developed a comprehensive Admin Panel and CMS for managing a spiritual content platform. "
                href=""
                image={getCldImageUrl({
                    width: 1920,
                    height: 1080,
                    src: 'images/projects/ypca/thumbnail-cover',
                })}
                live="http://yellowpagescalifornia.com/"
            />
            <FeaturedProjectCard
                title="Simpsi Govern"
                description="Developed a comprehensive Admin Panel and CMS for managing a spiritual content platform. "
                href=""
                image={getCldImageUrl({
                    width: 1920,
                    height: 1080,
                    src: 'images/projects/simpsi/thumbnail-cover',
                })}
                live=""
            />
        </section>
    );
}

function FeaturedProjectCard({
    title,
    description,
    image,
    href,
    live,
    aspect = '4/3',
}: {
    title: string;
    description: string;
    image: string;
    href: string;
    live: string | null;
    aspect?: string;
}) {
    return (
        <div className="relative isolate flex flex-col">
            <div className="relative bg-muted" style={{ aspectRatio: aspect }}>
                <Noise />
                <Image src={image} alt={title} unoptimized fill className="object-cover" preload={true} />
            </div>
            <div className="flex flex-col px-8 pt-6 pb-10">
                <TitleText>
                    {live ? (
                        <a href={live} className={'flex items-center gap-2 underline-offset-4 hover:underline'}>
                            <span className="absolute inset-0"></span>
                            {title}
                            <Icon node={Globe} className="size-4 text-foreground/40" />
                        </a>
                    ) : (
                        <span className={'flex items-center gap-2'}>
                            {title}
                            <Tooltip>
                                <TooltipTrigger delay={250}>
                                    <Icon node={Lock} className="size-4 text-muted-foreground/60" />
                                </TooltipTrigger>
                                <TooltipContent sideOffset={12}>Locked</TooltipContent>
                            </Tooltip>
                        </span>
                    )}
                </TitleText>
                <Text className="font-medium" tone={'muted-light'}>
                    {description}
                </Text>
            </div>
            <div className="z-10 mt-auto flex px-8 pb-6">
                <Link href={href} className={cn(buttonVariants({ variant: 'link', className: 'px-0 h-auto' }))}>
                    Case study <Icon node={ArrowRight} />
                </Link>
            </div>
        </div>
    );
}

export { PortfolioFeaturedProjects };
