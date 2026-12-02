import { cn } from 'cn';
import { ComponentProps } from 'react';

interface Props extends ComponentProps<'div'> {}

function Wrapper({ className, ...props }: Props) {
    return <div className={cn('mx-auto w-full max-w-7xl border-x p-8', className)} {...props} />;
}

export { Wrapper };
