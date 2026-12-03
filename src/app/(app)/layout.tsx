import Footer from '@/components/footer';
import Header from '@/components/header';
import { PropsWithChildren } from 'react';

interface Props extends PropsWithChildren {}

export default function AppLayout({ children }: Props) {
    return (
        <div className="relative flex min-h-full flex-col">
            <Header className={'sticky top-0 z-50'} />
            <main>{children}</main>
            <Footer />
        </div>
    );
}
