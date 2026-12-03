import { cn } from 'cn';
import { ComponentProps } from 'react';
import { cva, VariantProps } from 'class-variance-authority';

interface Props extends ComponentProps<'div'> {}

const wrapperVariant = cva('w-full p-8', {
    variants: {
        variant: {
            default: 'mx-auto max-w-7xl border-x',
            fluid: '',
        },
    },
    defaultVariants: {
        variant: 'default',
    },
});

function Wrapper({ className, variant = 'default', ...props }: Props & VariantProps<typeof wrapperVariant>) {
    return <div className={cn(wrapperVariant({ variant, className }))} {...props} />;
}

export { Wrapper, wrapperVariant };
