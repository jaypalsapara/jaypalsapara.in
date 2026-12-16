import { Noise } from '@/components/noise';
import { buttonVariants } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { wrapperVariant } from '@/components/wrapper';
import { cn } from 'cn';
import { ArrowRight, Globe, Lock } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { Text, TextLink, TitleText, typeset } from '@/components/typography';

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
                image={{
                    src: 'images/projects/bet-fqri/thumbnail-cover.jpg',
                    width: 2036,
                    height: 2036,
                    color: '#bfdbff',
                }}
                live="https://bet-fqri.com/"
            />
            <FeaturedProjectCard
                title="Yellow Pages California"
                description="A modern online business directory platform built to help users discover trusted local businesses and services across California."
                href=""
                image={{
                    src: 'images/projects/ypca/thumbnail-cover.jpg',
                    width: 2036,
                    height: 2546,
                    color: '#fed85c',
                }}
                live="https://yellowpagescalifornia.com/"
            />
            <FeaturedProjectCard
                title="Simpsi Govern"
                description="Project management platform to manage projects from organization to low level department with different assigned roles."
                href=""
                image={{
                    src: 'images/projects/simpsi/thumbnail-cover.jpg',
                    width: 2036,
                    height: 1684,
                    color: '#5193fb',
                }}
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
}: {
    title: string;
    description: string;
    image: {
        src: string;
        width: number;
        height: number;
        color: string;
    };
    href: string;
    live: string | null;
}) {
    return (
        <div className="group/featured-card relative isolate flex flex-col">
            <div className="relative overflow-hidden not-group-first/featured-card:-ml-px">
                <Noise />
                <Image
                    src={image.src}
                    width={image.width}
                    height={image.height}
                    alt={title}
                    unoptimized
                    preload
                    className="scale-103 object-cover transition-transform will-change-transform group-hover/featured-card:scale-100"
                />
                <span className="absolute inset-0 -z-1" style={{ backgroundColor: image.color }}></span>
            </div>
            <div className="flex flex-col px-8 pt-6 pr-20 pb-10">
                <TitleText>
                    {live ? (
                        <TextLink
                            href={live}
                            size={'h3'}
                            className={'mb-0 flex items-center gap-2 decoration-transparent decoration-[1.5px]'}
                        >
                            <span className="absolute inset-0"></span>
                            {title}
                            <Icon node={Globe} className="size-4 text-foreground/40" />
                        </TextLink>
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
                <Text className="max-w-[40ch] font-medium" tone={'muted-light'}>
                    {description}
                </Text>
            </div>
            <div className="z-10 mt-auto flex px-8 pb-10">
                <Link
                    href={href}
                    className={cn(
                        typeset({
                            variant: 'link',
                            size: 'paragraph',
                            className: 'inline-flex gap-1 items-center decoration-transparent font-medium',
                        }),
                    )}
                >
                    Case study <Icon node={ArrowRight} className="size-3.5" />
                </Link>
            </div>
        </div>
    );
}

export { PortfolioFeaturedProjects };
