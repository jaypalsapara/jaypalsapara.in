import { DisplayText, LeadText, TextLink } from '@/components/typography';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { wrapperVariant } from '@/components/wrapper';
import { cn } from 'cn';
import { ArrowUpRight } from 'lucide-react';
import { AnimateHeroSection } from '@/components/animate-hero-seciton';

interface Props {
    className?: string;
}

function PortfolioHero({ className }: Props) {
    return (
        <section className={cn(wrapperVariant({ className: 'pt-52 pb-24' }), className)}>
            <AnimateHeroSection>
                <DisplayText className="mb-12 text-4xl/[1.2]">
                    Jaypal helps you build and scale <br className="hidden md:block" /> ambitious applications.
                </DisplayText>

                <div className="max-w-[60ch] space-y-8">
                    <LeadText tone={'muted'}>
                        He designs and develops web applications that drive results. His experience covers SaaS, CMS,
                        e-commerce, directories, blogs, REST APIs, and custom projects.
                    </LeadText>
                    <LeadText tone={'muted'}>
                        Works for the full-stack applications of tomorrow with an efficient and modern stack:{' '}
                        <TextLink size={'lead'}>Laravel PHP</TextLink>, <TextLink size={'lead'}>MySQL</TextLink>,{' '}
                        <TextLink size={'lead'}>React</TextLink>, and <TextLink size={'lead'}>Inertia</TextLink>.
                    </LeadText>
                    <LeadText tone={'muted'}>
                        Everything from building applications from scratch to optimizing performance and preparing them
                        to scale.
                    </LeadText>
                </div>

                <div className={'mt-10 flex items-center gap-3'}>
                    <Button size={'xl'}>
                        Scheldule a call
                        <Icon node={ArrowUpRight} data-icon="inline-end" />
                    </Button>
                    <Button variant={'outline'} size={'xl'} className={'text-foreground'}>
                        Email me
                    </Button>
                </div>
            </AnimateHeroSection>
        </section>
    );
}

export { PortfolioHero };
