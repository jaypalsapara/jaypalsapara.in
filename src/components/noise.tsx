import { cn } from 'cn';
import { ComponentProps } from 'react';

interface Props extends ComponentProps<'svg'> {}

function Noise({ className }: Props) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className={cn(
                'pointer-events-none absolute inset-0 z-99 overflow-hidden opacity-75 mix-blend-overlay',
                className,
            )}
            width="100%"
            height="100%"
            preserveAspectRatio="none"
        >
            <defs>
                <filter id="_r_2c_-noise-filter">
                    <feTurbulence
                        type="turbulence"
                        baseFrequency="1"
                        numOctaves="1"
                        stitchTiles="stitch"
                        result="noise"
                    ></feTurbulence>
                    <feColorMatrix
                        type="matrix"
                        values="0 0 0 0 0
                        0 0 0 0 0
                        0 0 0 0 0
                        0 0 0 0.8 0"
                        result="coloredNoise"
                    ></feColorMatrix>
                </filter>
            </defs>
            <rect width="100%" height="100%" filter="url(#_r_2c_-noise-filter)"></rect>
        </svg>
    );
}

export { Noise };
