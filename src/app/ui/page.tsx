'use client';
import ReactIcon from '@/assets/icons/react-icon';
import { Cube, CubeContent } from '@/components/cube';
import { TestCube } from '@/components/test-cube';
import { DisplayText, HeadingText, SubtitleText, Text, TitleText } from '@/components/typography';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

export default function Ui() {
    const [count, setCount] = useState<number>(0);
    return (
        <>
            <div className="flex max-w-[60ch] flex-col p-12">
                <DisplayText>Laravel helps you build and scale ambitious applications.</DisplayText>
                <HeadingText>Laravel helps you build and scale ambitious applications.</HeadingText>
                <TitleText>Laravel helps you build and scale ambitious applications.</TitleText>
                <SubtitleText>Laravel helps you build and scale ambitious applications.</SubtitleText>
                <Text>
                    Keep routing, controllers, middleware, authorization, and data loading on your backend. Controllers
                    return a page name and its props, and Inertia renders the component.
                </Text>
                <Text as="a" href="#" variant={'link'}>
                    Link
                </Text>
            </div>
            <Button onClick={() => setCount((old) => old + 1)}>{count}</Button>
            <TestCube />
        </>
    );
}
