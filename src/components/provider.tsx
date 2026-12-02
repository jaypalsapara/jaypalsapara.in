import { PropsWithChildren } from 'react';
import { ThemeProvider } from '@/components/theme-provider';
import { TooltipProvider } from '@/components/ui/tooltip';

interface Props extends PropsWithChildren {}

export default function Provider({ children }: Props) {
    return (
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
            <TooltipProvider>{children}</TooltipProvider>
        </ThemeProvider>
    );
}
