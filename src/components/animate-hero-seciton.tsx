'use client';

import { cubicBezier, motion } from 'motion/react';
import { PropsWithChildren } from 'react';

function AnimateHeroSection({ children }: PropsWithChildren) {
    return (
        <motion.div
            initial={{
                y: '5%',
                opacity: 0.001,
                filter: 'blur(5px)',
            }}
            animate={{
                y: 0,
                opacity: 1,
                filter: 'blur(0px)',
            }}
            transition={{
                type: 'tween',
                duration: 0.6,
                ease: cubicBezier(0.39, 0.575, 0.565, 1.0),
            }}
            className="flex flex-col will-change-[transform,opacity,filter]"
        >
            {children}
        </motion.div>
    );
}

export { AnimateHeroSection };
