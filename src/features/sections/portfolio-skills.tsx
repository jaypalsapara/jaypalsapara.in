import { HeadingText, ParagraphText, Text, typeset } from '@/components/typography';
import { wrapperVariant } from '@/components/wrapper';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from 'cn';
import { Cube, CubeContent } from '@/components/cube';
import Abilities from '@/database/abilities';

interface Props {
    className?: string;
}

function PortfolioSkills({ className }: Props) {
    return (
        <section className={cn(wrapperVariant({ className: 'pt-20' }), className)}>
            <div>
                <HeadingText className="max-w-[45ch] text-pretty">
                    Possess skills in both creative and technical areas{' '}
                    <span className={cn(typeset({ size: 'inherit', tone: 'muted' }))}>
                        and offer reliable services.
                    </span>
                </HeadingText>
            </div>
            <div className="mt-8">
                <Tabs defaultValue="capabilities" className={'relative'}>
                    <TabsList variant={'line'} className={'gap-4 p-0'}>
                        <TabsTrigger value="capabilities" className={'px-0 pb-3 text-base'}>
                            Capabilities
                        </TabsTrigger>
                        <TabsTrigger value="technologies" className={'px-0 pb-3 text-base'}>
                            Technologies
                        </TabsTrigger>
                        <TabsTrigger value="integrations" className={'px-0 pb-3 text-base'}>
                            Integrations
                        </TabsTrigger>
                    </TabsList>
                    <span className="absolute top-8.75 -z-1 w-full border-t"></span>
                    <Capabilities />
                    <Technologies />
                    <Integrations />
                </Tabs>
            </div>
        </section>
    );
}

function Capabilities() {
    return (
        <TabsContent value="capabilities" className={'py-8'}>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,310px))] gap-x-6 gap-y-8">
                {Abilities.map((item) => (
                    <div key={`capabilities-${item.name}`} className="group/cube flex items-center gap-4">
                        <Cube faceHeight={28} color={item.color} highlightColor={item.color}>
                            <CubeContent className="p-8">
                                <item.icon className="text-white" />
                            </CubeContent>
                        </Cube>
                        <div className="flex flex-col">
                            <Text title={item.name} className="line-clamp-1">
                                {item.name}
                            </Text>
                            <ParagraphText title={item.descripiton} tone={'muted-light'} className="line-clamp-1">
                                {item.descripiton}
                            </ParagraphText>
                        </div>
                    </div>
                ))}
            </div>
        </TabsContent>
    );
}

function Technologies() {
    return (
        <TabsContent value="technologies" className={'py-8'}>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,310px))] gap-x-6 gap-y-8">
                {Abilities.map((item) => (
                    <div key={`capabilities-${item.name}`} className="group/cube flex items-center gap-4">
                        <Cube variant="thick" faceHeight={28} color={item.color} highlightColor={'#ffffffe6'}>
                            <CubeContent className="p-8">
                                <item.icon style={{ color: item.color }} />
                            </CubeContent>
                        </Cube>
                        <div className="flex flex-col">
                            <Text title={item.name} className="line-clamp-1">
                                {item.name}
                            </Text>
                            <ParagraphText title={item.descripiton} tone={'muted-light'} className="line-clamp-1">
                                {item.descripiton}
                            </ParagraphText>
                        </div>
                    </div>
                ))}
            </div>
        </TabsContent>
    );
}

function Integrations() {
    return (
        <TabsContent value="integrations" className={'py-8'}>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,310px))] gap-x-6 gap-y-8">
                {Abilities.map((item) => (
                    <div key={`capabilities-${item.name}`} className="group/cube flex items-center gap-4">
                        <Cube variant="slim" faceHeight={28} color={item.color} highlightColor={item.color}>
                            <CubeContent className="pt-14 pr-8 pb-8 pl-14">
                                <item.icon className="text-white" />
                            </CubeContent>
                        </Cube>
                        <div className="flex flex-col">
                            <Text title={item.name} className="line-clamp-1">
                                {item.name}
                            </Text>
                            <ParagraphText title={item.descripiton} tone={'muted-light'} className="line-clamp-1">
                                {item.descripiton}
                            </ParagraphText>
                        </div>
                    </div>
                ))}
            </div>
        </TabsContent>
    );
}

export { PortfolioSkills };
