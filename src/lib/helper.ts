import { MouseEvent, Ref } from 'react';

export const handleSmoothJump = (e: MouseEvent<HTMLAnchorElement>, itemRef: Ref<HTMLElement>) => {
    if (typeof itemRef === 'function' || !itemRef?.current) return;

    e.preventDefault();

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    itemRef.current.scrollIntoView({
        behavior: reduceMotion ? 'auto' : 'smooth',
        block: 'start',
    });

    history.replaceState(null, '', `#${itemRef.current.id}`);
};
