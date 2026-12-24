import { HeadingText, Text, typeset } from '@/components/typography';
import { wrapperVariant } from '@/components/wrapper';
import { cn } from 'cn';
import Image from 'next/image';
import { ComponentProps } from 'react';

interface Props extends ComponentProps<'section'> {}

function PortfolioAbout({ className }: Props) {
    return (
        <section className={cn(wrapperVariant({ className: 'pt-20 pb-10' }), className)}>
            <div className="pb-10">
                <HeadingText className="max-w-[45ch] text-pretty">
                    Jaypal Sapara is a web developer, based in Gujarat, India.{' '}
                    <span className={cn(typeset({ size: 'inherit', tone: 'muted' }))}>
                        His work spans web and mobile applications.
                    </span>
                </HeadingText>
                <Text className="max-w-[60ch]" tone={'muted-light'}>
                    Over the years, he has worked with companies, startups, and clients to turn ideas into reliable
                    digital products. He helps businesses strengthen their digital presence, streamline processes, reach
                    new customers, and build products ready to grow.
                </Text>
            </div>
            <Image
                src={'/images/me/me-dither.png'}
                width={1376}
                height={1100}
                alt="me"
                unoptimized
                className="-mx-8 w-[calc(100%+4rem)] max-w-none"
            />
            <div className="space-y-6 pt-10">
                <Text className="max-w-[60ch]" tone={'muted-light'}>
                    His experience covers SaaS, CMS, e-commerce, directories, blogs, REST APIs, and custom web
                    applications. He works on both new products and existing codebases, from building from scratch to
                    improving performance and preparing applications to scale.
                </Text>
                <Text className="max-w-[60ch]" tone={'muted-light'}>
                    Jaypal believes good development goes beyond writing code. It means understanding the problem,
                    choosing the right architecture, communicating clearly, and building solutions that remain reliable
                    and maintainable long after launch.
                </Text>
            </div>
        </section>
    );
}

export { PortfolioAbout };
