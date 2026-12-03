import { cn } from 'cn';
import { ComponentProps } from 'react';
import { Wrapper } from '@/components/wrapper';

interface Props extends ComponentProps<'footer'> {}

export default function Footer({ className, ...props }: Props) {
    return (
        <footer className={cn(className)} {...props}>
            <Wrapper className={'border-t'}>footer</Wrapper>
        </footer>
    );
}
