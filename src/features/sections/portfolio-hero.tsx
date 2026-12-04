import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Wrapper, wrapperVariant } from '@/components/wrapper';
import { cn } from 'cn';
import { ArrowUpRight } from 'lucide-react';

interface Props {
    className?: string;
}

function PortfolioHero({ className }: Props) {
    return (
        <section className={cn(wrapperVariant({ className: 'flex flex-col gap-10 pt-52 pb-24' }), className)}>
            <h1 className={'text-4xl/[1.2] font-medium tracking-[-0.03em]'}>
                Jaypal helps you build and scale <br />
                ambitious applications.
            </h1>

            <div
                className={
                    'flex max-w-160 flex-col gap-8 text-[17px] leading-normal tracking-[-0.01em] text-pretty text-neutral-600 dark:text-neutral-400'
                }
            >
                <p>
                    He designs and develops web applications that drive results. Fast response, Secure, Responsive UI,
                    and Clean code structure are the baseline of each project.
                </p>
                <p>
                    Works for the full-stack applications of tomorrow with efficient stack:{' '}
                    <a href="" data-ink="true" className={'inline-link'}>
                        Laravel PHP
                    </a>
                    ,{' '}
                    <a href="" data-ink="true" className={'inline-link'}>
                        React
                    </a>
                    , and{' '}
                    <a href="" data-ink="true" className={'inline-link'}>
                        Inertia
                    </a>
                </p>
                <p>Turning product ideas into shipped products and providing ongoing support.</p>

                <div className={'flex items-center gap-4'}>
                    <Button size={'xl'}>
                        Scheldule a call
                        <Icon node={ArrowUpRight} data-icon="inline-end" />
                    </Button>
                    <Button variant={'outline'} size={'xl'} className={'text-foreground'}>
                        Email me
                    </Button>
                </div>
            </div>
        </section>
    );
}

export { PortfolioHero };
