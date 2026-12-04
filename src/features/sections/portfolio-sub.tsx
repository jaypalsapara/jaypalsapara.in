'use client';

import { Cube, CubeContent, CubeFat, CubeFatTrans, CubeThick, CubeThin } from '@/components/cube';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Wrapper } from '@/components/wrapper';
import { handleSmoothJump } from '@/lib/helper';
import { clamp } from '@/lib/utils';
import { Laravel } from '@thesvg/react';
import { cn } from 'cn';
import {
    ComponentProps,
    createContext,
    Dispatch,
    PropsWithChildren,
    Ref,
    SetStateAction,
    useCallback,
    useContext,
    useEffect,
    useRef,
    useState,
} from 'react';

type ListType = { fragment: string; lable: string; ref: Ref<HTMLElement> };

type PortfolioSubContextProps = {
    list: ListType[];
    setList: Dispatch<SetStateAction<ListType[]>>;
};

const PortfolioSubContext = createContext<PortfolioSubContextProps | null>(null);

const usePortfolioSub = () => {
    const context = useContext(PortfolioSubContext);
    if (!context) throw new Error('usePortfolioSub should be inside PortfolioSubContextProvaider');
    return context;
};

interface Props extends PropsWithChildren {}

function PortfolioSub({ children }: Props) {
    const [list, setList] = useState<ListType[]>([]);

    return (
        <Wrapper className="grid divide-x p-0 xl:grid-cols-[min-content_1fr]">
            <PortfolioSubContext.Provider value={{ list, setList }}>
                <aside className="hidden w-53 px-8 py-20 xl:block">
                    <PortfolioSubNav />
                </aside>
                <div className="divide-y">{children}</div>
            </PortfolioSubContext.Provider>
        </Wrapper>
    );
}
function PortfolioSubNav() {
    const { list } = usePortfolioSub();
    const [activeFragmentIndex, setActiveFragmentIndex] = useState<number>(0);

    useEffect(() => {
        const obs = new IntersectionObserver(handleActiveSub, {
            rootMargin: '0px 0px -50% 0px',
            threshold: 0,
        });

        list.forEach((item) => {
            if (typeof item.ref === 'function' || !item.ref?.current) return;
            obs.observe(item.ref.current);
        });

        handleActiveSub();

        return () => obs.disconnect();
    }, [list]);

    const handleActiveSub = useCallback(() => {
        const triggerPoint = window.innerHeight * 0.5;

        const lastIndex = list.findLastIndex((item) => {
            if (typeof item.ref === 'function' || !item.ref?.current) return false;
            return item.ref.current.getBoundingClientRect().top <= triggerPoint;
        });

        setActiveFragmentIndex(clamp(lastIndex, 0, list.length));
    }, [list]);

    return (
        <nav className="relative xl:sticky xl:top-24">
            <span
                className="absolute -top-1.5 -left-8 h-8 w-1 bg-primary transition-transform will-change-transform"
                style={{ transform: `translateY(${activeFragmentIndex * 2.25}rem)` }}
            ></span>
            <ul role="list" className="flex flex-col gap-4">
                {list.map((item, index) => (
                    <li key={`sub-fragment-${item.fragment}`}>
                        <a
                            href={`#${item.fragment}`}
                            onClick={(e) => handleSmoothJump(e, item.ref)}
                            data-active={activeFragmentIndex === index}
                            className="relative block text-sm/5 font-medium tracking-[-0.01em] text-foreground/45 transition-colors after:absolute after:inset-x-0 after:-inset-y-2 data-active:text-foreground"
                        >
                            {item.lable}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    );
}

function PortfolioSubSection({
    className,
    listItem,
    ...props
}: ComponentProps<'section'> & {
    listItem: Omit<ListType, 'ref'>;
}) {
    const { setList } = usePortfolioSub();

    const ref = useRef<HTMLElement>(null);

    useEffect(() => {
        if (!ref.current) return;

        setList((prev) => [...prev, { ...listItem, ref }]);

        return () => setList((prev) => prev.filter((item) => item.fragment !== listItem.fragment));
    }, []);

    return (
        <section
            id={`${listItem.fragment}`}
            data-slot={'portfolio-sub'}
            data-fragment={listItem.fragment}
            className={cn('flex scroll-mt-16 flex-col gap-12 px-10 py-20', className)}
            ref={ref}
            {...props}
        />
    );
}

function PortfolioSubSkills() {
    return (
        <PortfolioSubSection listItem={{ fragment: 'skill', lable: 'Skills' }}>
            <div className="max-w-3xl">
                <h2 className="text-2xl/[1.3] font-medium tracking-[-0.02em] text-pretty">
                    Possess skills in both creative and technical areas{' '}
                    <span className="text-muted-foreground">and offer reliable services.</span>
                </h2>
            </div>
            <div>
                <Tabs defaultValue="capabilities">
                    <TabsList
                        variant={'line'}
                        className={'-mt-4 h-10! gap-6 *:px-0 *:text-base *:tracking-[-0.01em] *:after:bg-brand'}
                    >
                        <TabsTrigger value={'capabilities'}>Capabilities</TabsTrigger>
                        <TabsTrigger value={'technologies'}>Technologies</TabsTrigger>
                        <TabsTrigger value={'integrations'}>Integrations</TabsTrigger>
                    </TabsList>
                    <hr className="-mx-10 -mt-2" />
                    <TabsContent value={'capabilities'}>
                        <div className="flex items-center justify-center gap-0">
                            <Cube>
                                <CubeFatTrans color="transparant" >
                                    <CubeContent>
                                        <Laravel />
                                    </CubeContent>
                                </CubeFatTrans>
                            </Cube>
                            <Cube>
                                <CubeFat  color="#FF2D20"/>
                            </Cube>
                            <Cube>
                                <CubeThick color="#FF2D20">
                                    <CubeContent>
                                        <Laravel />
                                    </CubeContent>
                                </CubeThick>
                            </Cube>
                            <Cube>
                                <CubeThin color="#FF2D20" />
                            </Cube>
                        </div>
                    </TabsContent>
                </Tabs>
            </div>
        </PortfolioSubSection>
    );
}

function PortfolioSubInfo() {
    return (
        <PortfolioSubSection listItem={{ fragment: 'info', lable: 'Information' }}>
            <div className="flex max-w-3xl flex-col gap-4">
                <h2 className="text-2xl/[1.3] font-medium tracking-[-0.02em] text-pretty">
                    Jaypal Sapara is a developer, based in Gujarat, India.{' '}
                    <span className="text-foreground/50">His work spans web and mobile applications.</span>
                </h2>
                <p className="text-base/normal tracking-[-0.02em] text-foreground/65">
                    Over the years, he has worked with companies, startups, and clients to turn ideas into reliable
                    digital products. He helps businesses strengthen their digital presence, streamline processes, reach
                    new customers, and build products ready to grow.
                </p>
            </div>
            <div className="-mx-10 aspect-3/2 bg-muted"></div>
            <div className="flex max-w-3xl flex-col gap-4 text-base/normal tracking-[-0.02em] text-foreground/65">
                <p>
                    <span>His experience covers SaaS, CMS, e-commerce, directories, blogs, REST APIs</span>, and custom
                    web applications. He works on both new products and existing codebases, from building from scratch
                    to improving performance and preparing applications to scale.
                </p>
                <p>
                    <span className="text-foreground">Jaypal believes good development goes beyond writing code.</span>{' '}
                    It means understanding the problem, choosing the right architecture, communicating clearly, and
                    building solutions that remain reliable and maintainable long after launch.
                </p>
            </div>
        </PortfolioSubSection>
    );
}

function PortfolioSubExperience() {
    return (
        <PortfolioSubSection listItem={{ fragment: 'experience', lable: 'Experience' }}>
            <div className="max-w-3xl">
                <h2 className="text-2xl/[1.3] font-medium tracking-[-0.02em] text-pretty">
                    Jaypal Sapara is a developer, based in Gujarat, India.{' '}
                    <span className="text-muted-foreground">His work spans web and mobile applications.</span>
                </h2>
            </div>
            <div></div>
        </PortfolioSubSection>
    );
}

export { PortfolioSub, PortfolioSubSkills, PortfolioSubInfo, PortfolioSubExperience };
