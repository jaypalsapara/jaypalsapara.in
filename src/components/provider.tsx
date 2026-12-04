import { PropsWithChildren } from 'react';
import { ThemeProvider } from '@/components/theme-provider';
import { TooltipProvider } from '@/components/ui/tooltip';
import { ScreenIndicator } from '@/components/screen-indicator';

interface Props extends PropsWithChildren {}

export default function Provider({ children }: Props) {
    return (
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
            <TooltipProvider>
                {children}
                <ScreenIndicator />
            </TooltipProvider>
        </ThemeProvider>
    );
}
