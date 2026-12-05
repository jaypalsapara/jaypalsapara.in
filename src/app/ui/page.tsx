'use client';

import { Cube, CubeVariant, cubeVariants } from '@/components/cube';
import { Slider } from '@/components/ui/slider';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CSSProperties, useState } from 'react';

interface Props {}

export default function Ui({}: Props) {
    const [cubeVariant, setCubeVariant] = useState<CubeVariant>('fat');
    const [outerX, setOuterX] = useState<number>(-35.25);
    const [outerY, setOuterY] = useState<number>(45);

    return (
        <div className="flex flex-col items-center gap-10 p-12">
            <Cube
                variant={cubeVariant}
                visibleShadowOn="hover"
                style={
                    {
                        '--_outer-x': outerX + 'deg',
                        '--_outer-y': outerY + 'deg',
                    } as CSSProperties
                }
            />
            <Tabs defaultValue={cubeVariants[0]} onValueChange={setCubeVariant}>
                <TabsList>
                    {cubeVariants.map((v) => (
                        <TabsTrigger key={`var-${v}`} value={v}>
                            {v}
                        </TabsTrigger>
                    ))}
                </TabsList>
            </Tabs>
            <div className="flex flex-col gap-4 text-sm">
                <div className="flex w-md flex-col gap-2">
                    <label htmlFor="" className="text-nowrap tabular-nums">
                        Outer X <span className="font-medium">({outerX} deg)</span>
                    </label>
                    <Slider
                        defaultValue={outerX}
                        value={outerX}
                        min={-360}
                        max={360}
                        step={0.25}
                        onValueChange={(x) => setOuterX(x as number)}
                    />
                </div>
                <div className="flex w-md flex-col gap-2">
                    <label htmlFor="" className="text-nowrap tabular-nums">
                        Outer Y <span className="font-medium">({outerY} deg)</span>
                    </label>
                    <Slider
                        defaultValue={outerY}
                        value={outerY}
                        min={-360}
                        max={360}
                        step={0.25}
                        onValueChange={(y) => setOuterY(y as number)}
                    />
                </div>
            </div>
        </div>
    );
}
