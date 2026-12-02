import Footer from '@/components/footer';
import Header from '@/components/header';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Wrapper } from '@/components/wrapper';
import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';

export default function Home() {
    return (
        <>
            <Header />
            <Wrapper className={'flex flex-col gap-10 pt-52 pb-24'}>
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
                        Design and develop web applications that drive outcomes. Performance, strong security,
                        responsive interfaces, and clean, maintainable code are the standard for every project.
                    </p>

                    <div className={'flex items-center gap-4'}>
                        <Button size={'lg'}>
                            Scheldule a call
                            <Icon node={ArrowUpRight} />
                        </Button>
                        <Button variant={'outline'} size={'lg'} className={'text-foreground'}>
                            Email me
                        </Button>
                    </div>
                </div>
            </Wrapper>
            <Footer />
        </>
    );
}
