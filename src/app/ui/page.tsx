import { typeset } from '@/components/typography';
import { cn } from 'cn';

interface Props {}

export default function Ui({}: Props) {
    return (
        <div className="flex max-w-[70ch] flex-col p-12">
            <h1 className={cn(typeset({ size: 'h1' }))}>Laravel helps you build and scale ambitious applications.</h1>
            <h2 className={cn(typeset({ size: 'h2' }))}>Laravel helps you build and scale ambitious applications.</h2>
            <h3 className={cn(typeset({ size: 'h3' }))}>Laravel helps you build and scale ambitious applications.</h3>
            <h4 className={cn(typeset({ size: 'h4' }))}>Laravel helps you build and scale ambitious applications.</h4>
            <div className="space-y-2">
                <p className={cn(typeset({ size: 'lead' }))}>
                    Keep routing, controllers, middleware, authorization, and data loading on your backend. Controllers
                    return a page name and its props, and Inertia renders the component.
                </p>
                <p className={cn(typeset())}>
                    Keep routing, controllers, middleware, authorization, and data loading on your backend. Controllers
                    return a page name and its props, and Inertia renders the component.
                </p>
                <p className={cn(typeset({ size: 'paragraph' }))}>
                    Keep routing, controllers, middleware, authorization, and data loading on your backend. Controllers
                    return a page name and its props, and Inertia renders the component.
                </p>
                <p className={cn(typeset({ size: 'caption' }))}>
                    Keep routing, controllers, middleware, authorization, and data loading on your backend. Controllers
                    return a page name and its props, and Inertia renders the component.
                </p>
                <a href="" className={typeset({ variant: 'link' })}>
                    Link
                </a>
            </div>
        </div>
    );
}
