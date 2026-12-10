import { cva } from 'class-variance-authority';

export const typeset = cva('font-normal text-pretty text-foreground', {
    variants: {
        variant: {
            default: 'text-foreground',
            link: 'underline decoration-foreground/20 underline-offset-[0.3em] transition-colors duration-150 hover:decoration-foreground',
        },
        size: {
            h1: 'mb-4.5 text-4xl/[1.2] font-medium tracking-[-0.03em]',
            h2: 'mb-3 text-2xl/[1.3] font-medium tracking-[-0.02em]',
            h3: 'mb-2 text-lg/[1.4] font-medium tracking-[-0.02em]',
            h4: 'mb-1.25 text-base/normal font-medium tracking-[-0.02em]',
            lead: 'text-base/normal tracking-[-0.02em]',
            body: 'text-[0.9375rem]/normal tracking-[-0.02em]',
            paragraph: 'text-sm/normal tracking-[-0.01em]',
            caption: 'text-xs/[1.6] tracking-[-0.005em]',
        },
    },
    defaultVariants: {
        variant: 'default',
        size: 'body',
    },
});
