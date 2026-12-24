import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from 'cn';
import { type ElementType, type ComponentProps } from 'react';

type TextProps<T extends ElementType> = {
    as?: T;
} & Omit<ComponentProps<T>, 'as'> &
    VariantProps<typeof typeset>;

export const typeset = cva('text-pretty', {
    variants: {
        variant: {
            default: '',
            link: 'cursor-pointer underline decoration-foreground/20 decoration-1 underline-offset-[0.3em] transition-colors duration-150 hover:decoration-foreground',
        },
        size: {
            h1: 'mb-6 text-[2rem]/[1.2] font-medium tracking-[-0.035em] text-balance',
            h2: 'mb-4 text-2xl/[1.3] font-medium tracking-[-0.02em] text-balance',
            h3: 'mb-2 text-lg/[1.4] font-medium tracking-[-0.02em] text-balance',
            h4: 'mb-1.25 text-base/normal font-medium tracking-[-0.02em] text-balance',
            lead: 'text-[1.0625rem]/normal font-normal tracking-[-0.02em]',
            body: 'text-base/normal font-normal tracking-[-0.02em]',
            paragraph: 'text-sm/normal font-normal tracking-[-0.01em]',
            caption: 'text-xs/[1.6] font-normal tracking-[-0.005em]',
            inherit: '',
        },
        tone: {
            default: 'text-foreground',
            muted: 'text-foreground/60',
            'muted-light': 'text-foreground/50',
        },
    },
    defaultVariants: {
        variant: 'default',
        size: 'body',
    },
});

export function DisplayText({
    className,
    variant = 'default',
    size = 'h1',
    tone = 'default',
    ...props
}: ComponentProps<'h1'> & VariantProps<typeof typeset>) {
    return <h1 className={cn(typeset({ size, variant, tone, className }))} {...props} />;
}

export function HeadingText({
    className,
    variant = 'default',
    size = 'h2',
    tone = 'default',
    ...props
}: ComponentProps<'h2'> & VariantProps<typeof typeset>) {
    return <h2 className={cn(typeset({ size, variant, tone, className }))} {...props} />;
}

export function TitleText({
    className,
    variant = 'default',
    size = 'h3',
    tone = 'default',
    ...props
}: ComponentProps<'h3'> & VariantProps<typeof typeset>) {
    return <h3 className={cn(typeset({ size, variant, tone, className }))} {...props} />;
}

export function SubtitleText({
    className,
    variant = 'default',
    size = 'h4',
    tone = 'default',
    ...props
}: ComponentProps<'h4'> & VariantProps<typeof typeset>) {
    return <h4 className={cn(typeset({ size, variant, tone, className }))} {...props} />;
}

export function LeadText({
    className,
    variant = 'default',
    size = 'lead',
    tone = 'default',
    ...props
}: ComponentProps<'p'> & VariantProps<typeof typeset>) {
    return <p className={cn(typeset({ size, variant, tone, className }))} {...props} />;
}

export function Text<T extends ElementType = 'p'>({
    as,
    className,
    variant = 'default',
    size = 'body',
    tone = 'default',
    ...props
}: TextProps<T>) {
    const Comp = as ?? 'p';
    return <Comp className={cn(typeset({ size, variant, tone, className }))} {...props} />;
}

export function ParagraphText({
    className,
    variant = 'default',
    size = 'paragraph',
    tone = 'default',
    ...props
}: ComponentProps<'p'> & VariantProps<typeof typeset>) {
    return <p className={cn(typeset({ size, variant, tone, className }))} {...props} />;
}

export function CaptionText({
    className,
    variant = 'default',
    size = 'caption',
    tone = 'default',
    ...props
}: ComponentProps<'p'> & VariantProps<typeof typeset>) {
    return <p className={cn(typeset({ size, variant, tone, className }))} {...props} />;
}

export function TextLink({
    className,
    variant = 'link',
    size = 'body',
    tone = 'default',
    ...props
}: ComponentProps<'a'> & VariantProps<typeof typeset>) {
    return <a className={cn(typeset({ size, variant, tone, className }))} {...props} />;
}
