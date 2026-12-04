import { Noise } from '@/components/noise';
import { Button, buttonVariants } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { wrapperVariant } from '@/components/wrapper';
import { cn } from 'cn';
import { ArrowRight, Globe } from 'lucide-react';
import Link from 'next/link';

interface Props {
    className?: string;
}

function PortfolioFeaturedProjects({ className }: Props) {
    return (
        <section className={cn(wrapperVariant({ className: 'p-0 grid grid-cols-3 divide-x' }), className)}>
            <FeaturedProjectCard />
            <FeaturedProjectCard />
            <FeaturedProjectCard />
        </section>
    );
}

function FeaturedProjectCard() {
    return (
        <div className="relative isolate flex flex-col even:*:first:aspect-square">
            <div className="aspect-4/3 bg-muted relative">
                <Noise />
                <img src="https://picsum.photos/200/300" alt="" className="size-full object-cover" />
            </div>
            <div className="flex flex-col gap-2 px-8 pt-6 pb-10">
                <h3 className="text-lg/[1.4] font-medium tracking-[-0.02em]">
                    <a href="#" className={'flex items-center gap-2 underline-offset-4 hover:underline'}>
                        <span className="absolute inset-0"></span>
                        Laravel Cloud
                        <Icon node={Globe} className="size-4 text-muted-foreground/60" />
                    </a>
                </h3>
                <p className={'text-base/normal font-medium tracking-[-0.01em] text-pretty text-muted-foreground/80'}>
                    The best place to deploy, run, and scale your applications.
                </p>
            </div>
            <div className="z-10 mt-auto flex px-8 pb-6">
                <Link href={'/'} className={cn(buttonVariants({ variant: 'link', className: 'px-0 h-auto' }))}>
                    Case study <Icon node={ArrowRight} />
                </Link>
            </div>
        </div>
    );
}

export { PortfolioFeaturedProjects };
