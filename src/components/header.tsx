'use client';

import { cn } from 'cn';
import { ComponentProps, useEffect, useRef, useState } from 'react';
import { Wrapper } from '@/components/wrapper';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { ArrowUpRight } from 'lucide-react';
import { ThemeToggle } from './theme-toggle';

interface Props extends ComponentProps<'header'> {}

export default function Header({ className, ...props }: Props) {
    const topLineRef = useRef<HTMLDivElement | null>(null);
    const [isScrolled, setIsScrolled] = useState<boolean>(false);

    useEffect(() => {
        if (!topLineRef.current) return;

        const obs = new IntersectionObserver(([e]) => setIsScrolled(!e.isIntersecting));
        obs.observe(topLineRef.current);

        return () => obs.disconnect();
    }, []);

    return (
        <>
            <div ref={topLineRef} className="absolute top-0 h-px w-full" />
            <header className={cn('flex h-16 bg-background', className)} {...props}>
                <Wrapper
                    className={cn(
                        'flex h-full items-center border-b border-b-transparent py-0',
                        isScrolled && 'border-b-border',
                    )}
                >
                    <div className={'ms-auto flex items-center gap-2'}>
                        <ThemeToggle />
                        <Button>
                            Scheldule a call
                            <Icon node={ArrowUpRight} />
                        </Button>
                    </div>
                </Wrapper>
            </header>
        </>
    );
}
