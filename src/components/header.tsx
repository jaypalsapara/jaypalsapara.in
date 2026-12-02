import { cn } from 'cn';
import { ComponentProps } from 'react';
import { Wrapper } from '@/components/wrapper';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { ArrowUpRight } from 'lucide-react';
import { ThemeToggle } from './theme-toggle';

interface Props extends ComponentProps<'header'> {}

export default function Header({ className, ...props }: Props) {
    return (
        <header className={cn('flex h-16', className)} {...props}>
            <Wrapper className={'flex h-full items-center py-0'}>
                <div className={'ms-auto flex items-center gap-2'}>
                    <ThemeToggle />
                    <Button>
                        Scheldule a call
                        <Icon node={ArrowUpRight} />
                    </Button>
                </div>
            </Wrapper>
        </header>
    );
}
