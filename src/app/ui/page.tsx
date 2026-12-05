'use client';

import { Cube, CubeVariant, cubeVariants } from '@/components/cube';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useState } from 'react';

interface Props {}

export default function Ui({}: Props) {
    const [cubeVariant, setCubeVariant] = useState<CubeVariant>('fat');

    return (
        <div>
            <Tabs defaultValue={cubeVariants[0]} onValueChange={setCubeVariant}>
                <TabsList>
                    {cubeVariants.map((v) => (
                        <TabsTrigger key={`var-${v}`} value={v}>
                            {v}
                        </TabsTrigger>
                    ))}
                </TabsList>
            </Tabs>
            <Cube variant={cubeVariant} />
        </div>
    );
}
