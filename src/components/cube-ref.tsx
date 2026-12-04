import { cn } from 'cn';
import { ComponentProps, ReactNode } from 'react';

interface Props extends ComponentProps<'div'> {
    shadow?: 'onHover' | 'always';
}

function Cube({ className, shadow = 'onHover', ...props }: Props) {
    return (
        <div
            className={cn(
                'group/cube flex size-16 items-center justify-center overflow-hidden p-0.5',
                '**:data-[cube-face^=inner-]:transition-transform hover:**:data-[cube-face^=inner-]:-translate-y-5',
                '**:data-[cube-face^=outer-]:transition-transform hover:**:data-[cube-face^=outer-]:-translate-y-5',
                '**:data-[cube-corner^=outer-]:transition-transform hover:**:data-[cube-corner^=outer-]:-translate-y-5',
                shadow === 'onHover'
                    ? '**:data-[cube-face=shadow]:opacity-0 **:data-[cube-face=shadow]:transition-opacity hover:**:data-[cube-face=shadow]:opacity-40'
                    : '',
                className,
            )}
            {...props}
        />
    );
}

function CubeContent({
    children,
    className,
    xRay = false,
}: {
    children: ReactNode;
    className?: string;
    xRay?: boolean;
}) {
    return (
        <g className={cn('scale-80 *:translate-5.25', className)}>
            {children}
            {xRay && <rect fill="red" width={'100%'} height={'100%'} />}
        </g>
    );
}

interface CubeProps extends ComponentProps<'svg'> {
    color?: string;
}

function CubeFat({ children, color = '#3F81EA', ...props }: CubeProps) {
    return (
        <svg
            data-slot="cube-fat"
            width="350"
            height="350"
            viewBox="0 0 350 350"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            {...props}
        >
            <g id="Cube-fat">
                <g id="frame">
                    <foreignObject x="0" y="0" width="350" height="350" overflow="visible" data-figma-3d="true">
                        <div style={{ position: 'relative', width: '350px', height: '350px' }}>
                            <div
                                data-cube="outer"
                                style={{
                                    position: 'absolute',
                                    left: '0',
                                    top: '0',
                                    margin: '0',
                                    width: '200px',
                                    height: '200px',
                                    transformOrigin: '0 0',
                                    transform:
                                        'matrix(1, 0, 0, 1, 75, 75) translate(50%, 50%) rotateX(var(--_outer-x,-35.25deg)) rotateY(var(--_outer-y,45deg)) translate(-50%, -50%)',
                                    transformStyle: 'preserve-3d',
                                }}
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="200"
                                    height="200"
                                    overflow="visible"
                                    style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                >
                                    <g id="Outer"></g>
                                </svg>
                                <div
                                    data-cube-face="outer-front"
                                    style={{
                                        position: 'absolute',
                                        left: '0',
                                        top: '0',
                                        margin: '0',
                                        width: '200px',
                                        height: '200px',
                                        transformOrigin: '0 0',
                                        transform:
                                            'matrix(1, 0, 0, 1, 0, 0) translateZ(100px) rotateX(-180deg) rotateY(-180deg) rotateZ(-180deg)',
                                    }}
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="200"
                                        height="200"
                                        overflow="visible"
                                        style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                    >
                                        <g id="Faces - front">
                                            <rect
                                                width="200"
                                                height="200"
                                                stroke="black"
                                                strokeWidth="6"
                                                strokeLinejoin="bevel"
                                            />
                                            <rect
                                                id="Rectangle 34624836"
                                                width="200"
                                                height="200"
                                                fill="white"
                                                fillOpacity="0.05"
                                            />
                                        </g>
                                    </svg>
                                </div>
                                <div
                                    data-cube-face="outer-left"
                                    style={{
                                        position: 'absolute',
                                        left: '0',
                                        top: '0',
                                        margin: '0',
                                        width: '200px',
                                        height: '200px',
                                        transformOrigin: '0 0',
                                        transform: 'matrix(1, 0, 0, 1, 0, 0) translateZ(-100px) rotateY(-90deg)',
                                    }}
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="200"
                                        height="200"
                                        overflow="visible"
                                        style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                    >
                                        <g id="Faces - left">
                                            <rect
                                                width="200"
                                                height="200"
                                                stroke="black"
                                                strokeWidth="6"
                                                strokeLinejoin="bevel"
                                            />
                                            <rect
                                                id="Rectangle 34624836_2"
                                                width="200"
                                                height="200"
                                                fill="#808080"
                                                fillOpacity="0.3"
                                            />
                                        </g>
                                    </svg>
                                </div>
                                <div
                                    data-cube-face="outer-top"
                                    style={{
                                        position: 'absolute',
                                        left: '0',
                                        top: '0',
                                        margin: '0',
                                        width: '200px',
                                        height: '200px',
                                        transformOrigin: '0 0',
                                        transform:
                                            'matrix(1, 0, 0, 1, 200, 0) translateZ(-100px) rotateX(-90deg) rotateY(-180deg) rotateZ(-90deg)',
                                    }}
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="200"
                                        height="200"
                                        overflow="visible"
                                        style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                    >
                                        <g id="Faces - top">
                                            <rect
                                                width="200"
                                                height="200"
                                                stroke="black"
                                                strokeWidth="6"
                                                strokeLinejoin="bevel"
                                            />
                                            <rect
                                                id="Rectangle 34624836_3"
                                                width="200"
                                                height="200"
                                                fill="#FAFAFA"
                                                fillOpacity="0.4"
                                            />
                                        </g>
                                    </svg>
                                </div>
                                <div
                                    data-cube-face="shadow"
                                    style={{
                                        position: 'absolute',
                                        left: '0',
                                        top: '0',
                                        margin: '0',
                                        width: '200px',
                                        height: '200px',
                                        transformOrigin: '0 0',
                                        transform:
                                            'matrix(1, 0, 0, 1, 0, 200) translateZ(100px) rotateX(90deg) rotateY(180deg) rotateZ(-180deg)',
                                    }}
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="200"
                                        height="200"
                                        overflow="visible"
                                        style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                    >
                                        <g id="Faces - shadow">
                                            <rect
                                                width="200"
                                                height="200"
                                                stroke="black"
                                                strokeWidth="6"
                                                strokeLinejoin="bevel"
                                            />
                                            <rect id="Rectangle 34624836_4" width="200" height="200" fill="black" />
                                        </g>
                                    </svg>
                                </div>
                                <div
                                    data-cube-face="outer-bottom"
                                    style={{
                                        position: 'absolute',
                                        left: '0',
                                        top: '0',
                                        margin: '0',
                                        width: '200px',
                                        height: '200px',
                                        transformOrigin: '0 0',
                                        transform:
                                            'matrix(1, 0, 0, 1, 0, 200) translateZ(100px) rotateX(90deg) rotateY(180deg) rotateZ(-180deg)',
                                    }}
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="200"
                                        height="200"
                                        overflow="visible"
                                        style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                    >
                                        <g id="Faces - bottom">
                                            <rect
                                                width="200"
                                                height="200"
                                                stroke="black"
                                                strokeWidth="6"
                                                strokeLinejoin="bevel"
                                            />
                                            <rect
                                                id="Rectangle 34624836_5"
                                                width="200"
                                                height="200"
                                                fill="#D9D9D9"
                                                fillOpacity="0.2"
                                            />
                                        </g>
                                    </svg>
                                </div>
                                <div
                                    data-cube-face="outer-back"
                                    style={{
                                        position: 'absolute',
                                        left: '0',
                                        top: '0',
                                        margin: '0',
                                        width: '200px',
                                        height: '200px',
                                        transformOrigin: '0 0',
                                        transform:
                                            'matrix(1, 0, 0, 1, 200, 200) translateZ(-100px) rotateY(-180deg) rotateZ(-90deg)',
                                    }}
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="200"
                                        height="200"
                                        overflow="visible"
                                        style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                    >
                                        <g id="Faces - back">
                                            <rect
                                                width="200"
                                                height="200"
                                                stroke="black"
                                                strokeWidth="6"
                                                strokeLinejoin="bevel"
                                            />
                                            <rect
                                                id="Rectangle 34624836_6"
                                                width="200"
                                                height="200"
                                                fill="#D9D9D9"
                                                fillOpacity="0.2"
                                            />
                                        </g>
                                    </svg>
                                </div>
                                <div
                                    data-cube-face="outer-right"
                                    style={{
                                        position: 'absolute',
                                        left: '0',
                                        top: '0',
                                        margin: '0',
                                        width: '200px',
                                        height: '200px',
                                        transformOrigin: '0 0',
                                        transform:
                                            'matrix(1, 0, 0, 1, 200, 200) translateZ(100px) rotateX(-90deg) rotateY(90deg)',
                                    }}
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="200"
                                        height="200"
                                        overflow="visible"
                                        style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                    >
                                        <g id="Faces - right">
                                            <rect
                                                width="200"
                                                height="200"
                                                stroke="black"
                                                strokeWidth="6"
                                                strokeLinejoin="bevel"
                                            />
                                            <rect
                                                id="Rectangle 34624836_7"
                                                width="200"
                                                height="200"
                                                fill="#D9D9D9"
                                                fillOpacity="0.2"
                                            />
                                        </g>
                                    </svg>
                                </div>
                                <div
                                    style={{
                                        position: 'absolute',
                                        left: '0',
                                        top: '0',
                                        margin: '0',
                                        width: '157.5px',
                                        height: '157.5px',
                                        transformOrigin: '0 0',
                                        transform: 'matrix(1, 0, 0, 1, 21.25, 21.25)',
                                        transformStyle: 'preserve-3d',
                                    }}
                                    data-cube="inner"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="157.5"
                                        height="157.5"
                                        overflow="visible"
                                        style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                    >
                                        <g id="Inner"></g>
                                    </svg>
                                    <div
                                        style={{
                                            position: 'absolute',
                                            left: '0',
                                            top: '0',
                                            margin: '0',
                                            width: '157.5px',
                                            height: '157.5px',
                                            transformOrigin: '0 0',
                                            transform:
                                                'matrix(1, 0, 0, 1, 0, 0) translateZ(78.75px) rotateX(-180deg) rotateY(-180deg) rotateZ(-180deg)',
                                        }}
                                        data-cube-face="inner-front"
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="157.5"
                                            height="157.5"
                                            overflow="visible"
                                            style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                        >
                                            <g id="Faces - front_2">
                                                <rect
                                                    width="157.5"
                                                    height="157.5"
                                                    stroke="black"
                                                    strokeWidth="6"
                                                    strokeLinejoin="bevel"
                                                />
                                                <rect
                                                    id="Rectangle 34624836_8"
                                                    width="157.5"
                                                    height="157.5"
                                                    fill={color}
                                                    fillOpacity="0.8"
                                                />
                                                {children}
                                            </g>
                                        </svg>
                                    </div>
                                    <div
                                        style={{
                                            position: 'absolute',
                                            left: '0',
                                            top: '0',
                                            margin: '0',
                                            width: '157.5px',
                                            height: '157.5px',
                                            transformOrigin: '0 0',
                                            transform: 'matrix(1, 0, 0, 1, 0, 0) translateZ(-78.75px) rotateY(-90deg)',
                                        }}
                                        data-cube-face="inner-left"
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="157.5"
                                            height="157.5"
                                            overflow="visible"
                                            style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                        >
                                            <g id="Faces - left_2">
                                                <rect
                                                    width="157.5"
                                                    height="157.5"
                                                    stroke="black"
                                                    strokeWidth="6"
                                                    strokeLinejoin="bevel"
                                                />
                                                <rect
                                                    id="Rectangle 34624836_9"
                                                    width="157.5"
                                                    height="157.5"
                                                    fill={color}
                                                    fillOpacity="0.8"
                                                />
                                            </g>
                                        </svg>
                                    </div>
                                    <div
                                        style={{
                                            position: 'absolute',
                                            left: '0',
                                            top: '0',
                                            margin: '0',
                                            width: '157.5px',
                                            height: '157.5px',
                                            transformOrigin: '0 0',
                                            transform:
                                                'matrix(1, 0, 0, 1, 157.5, 0) translateZ(-78.75px) rotateX(-90deg) rotateY(-180deg) rotateZ(-90deg)',
                                        }}
                                        data-cube-face="inner-top"
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="157.5"
                                            height="157.5"
                                            overflow="visible"
                                            style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                        >
                                            <g id="Faces - top_2">
                                                <rect
                                                    width="157.5"
                                                    height="157.5"
                                                    stroke="black"
                                                    strokeWidth="6"
                                                    strokeLinejoin="bevel"
                                                />
                                                <rect
                                                    id="Rectangle 34624836_10"
                                                    width="157.5"
                                                    height="157.5"
                                                    fill={color}
                                                    fillOpacity="0.8"
                                                />
                                            </g>
                                        </svg>
                                    </div>
                                    <div
                                        style={{
                                            position: 'absolute',
                                            left: '0',
                                            top: '0',
                                            margin: '0',
                                            width: '157.5px',
                                            height: '157.5px',
                                            transformOrigin: '0 0',
                                            transform:
                                                'matrix(1, 0, 0, 1, 0, 157.5) translateZ(78.75px) rotateX(90deg) rotateY(180deg) rotateZ(-180deg)',
                                        }}
                                        data-cube-face="inner-bottom"
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="157.5"
                                            height="157.5"
                                            overflow="visible"
                                            style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                        >
                                            <g id="Faces - bottom_2">
                                                <rect
                                                    width="157.5"
                                                    height="157.5"
                                                    stroke="black"
                                                    strokeWidth="6"
                                                    strokeLinejoin="bevel"
                                                />
                                                <rect
                                                    id="Rectangle 34624836_11"
                                                    width="157.5"
                                                    height="157.5"
                                                    fill={color}
                                                    fillOpacity="0.8"
                                                />
                                            </g>
                                        </svg>
                                    </div>
                                    <div
                                        style={{
                                            position: 'absolute',
                                            left: '0',
                                            top: '0',
                                            margin: '0',
                                            width: '157.5px',
                                            height: '157.5px',
                                            transformOrigin: '0 0',
                                            transform:
                                                'matrix(1, 0, 0, 1, 157.5, 157.5) translateZ(-78.75px) rotateY(-180deg) rotateZ(-90deg)',
                                        }}
                                        data-cube-face="inner-back"
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="157.5"
                                            height="157.5"
                                            overflow="visible"
                                            style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                        >
                                            <g id="Faces - back_2">
                                                <rect
                                                    width="157.5"
                                                    height="157.5"
                                                    stroke="black"
                                                    strokeWidth="6"
                                                    strokeLinejoin="bevel"
                                                />
                                                <rect
                                                    id="Rectangle 34624836_12"
                                                    width="157.5"
                                                    height="157.5"
                                                    fill={color}
                                                    fillOpacity="0.8"
                                                />
                                            </g>
                                        </svg>
                                    </div>
                                    <div
                                        style={{
                                            position: 'absolute',
                                            left: '0',
                                            top: '0',
                                            margin: '0',
                                            width: '157.5px',
                                            height: '157.5px',
                                            transformOrigin: '0 0',
                                            transform:
                                                'matrix(1, 0, 0, 1, 157.5, 157.5) translateZ(78.75px) rotateX(-90deg) rotateY(90deg)',
                                        }}
                                        data-cube-face="inner-right"
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="157.5"
                                            height="157.5"
                                            overflow="visible"
                                            style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                        >
                                            <g id="Faces - right_2">
                                                <rect
                                                    width="157.5"
                                                    height="157.5"
                                                    stroke="black"
                                                    strokeWidth="6"
                                                    strokeLinejoin="bevel"
                                                />
                                                <rect
                                                    id="Rectangle 34624836_13"
                                                    width="157.5"
                                                    height="157.5"
                                                    fill={color}
                                                    fillOpacity="0.8"
                                                />
                                            </g>
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </foreignObject>
                </g>
            </g>
            <defs>
                <clipPath id="clip0_291_263">
                    <rect width="350" height="350" fill="white" />
                </clipPath>
            </defs>
        </svg>
    );
}

function CubeThick({ children, color = '#3F81EA', ...props }: CubeProps) {
    return (
        <svg
            data-slot="cube-thick"
            width="350"
            height="350"
            viewBox="0 0 350 350"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            {...props}
        >
            <g id="Cube-thick">
                <g id="Frame">
                    <foreignObject x="0" y="0" width="350" height="350" overflow="visible" data-figma-3d="true">
                        <div style={{ position: 'relative', width: '350px', height: '350px' }}>
                            <div
                                data-cube="outer"
                                style={{
                                    position: 'absolute',
                                    left: '0',
                                    top: '0',
                                    margin: '0',
                                    width: '200px',
                                    height: '200px',
                                    transformOrigin: '0 0',
                                    transform:
                                        'matrix(1, 0, 0, 1, 110.5, 95.5) translate(50%, 50%) rotateX(-35.25deg) rotateY(45deg) translate(-50%, -50%)',
                                    transformStyle: 'preserve-3d',
                                }}
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="200"
                                    height="200"
                                    overflow="visible"
                                    style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                >
                                    <g id="Outer"></g>
                                </svg>
                                <div
                                    data-cube-face="outer-front"
                                    style={{
                                        position: 'absolute',
                                        left: '0',
                                        top: '0',
                                        margin: '0',
                                        width: '200px',
                                        height: '200px',
                                        transformOrigin: '0 0',
                                        transform:
                                            'matrix(1, 0, 0, 1, 0, 0) rotateX(-180deg) rotateY(-180deg) rotateZ(-180deg)',
                                    }}
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="200"
                                        height="200"
                                        overflow="visible"
                                        style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                    >
                                        <g id="Faces - front">
                                            <rect
                                                width="200"
                                                height="200"
                                                stroke="black"
                                                strokeWidth="6"
                                                strokeLinejoin="bevel"
                                            />
                                            <rect
                                                id="Rectangle 34624836"
                                                width="200"
                                                height="200"
                                                fill="white"
                                                fillOpacity="0.05"
                                            />
                                        </g>
                                    </svg>
                                </div>
                                <div
                                    data-cube-face="outer-left"
                                    style={{
                                        position: 'absolute',
                                        left: '0',
                                        top: '0',
                                        margin: '0',
                                        width: '100px',
                                        height: '200px',
                                        transformOrigin: '0 0',
                                        transform: 'matrix(1, 0, 0, 1, 0, 0) translateZ(-100px) rotateY(-90deg)',
                                    }}
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="100"
                                        height="200"
                                        overflow="visible"
                                        style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                    >
                                        <g id="Faces - left">
                                            <rect
                                                width="100"
                                                height="200"
                                                stroke="black"
                                                strokeWidth="6"
                                                strokeLinejoin="bevel"
                                            />
                                            <rect
                                                id="Rectangle 34624836_2"
                                                width="100"
                                                height="200"
                                                fill="#808080"
                                                fillOpacity="0.3"
                                            />
                                        </g>
                                    </svg>
                                </div>
                                <div
                                    data-cube-face="outer-top"
                                    style={{
                                        position: 'absolute',
                                        left: '0',
                                        top: '0',
                                        margin: '0',
                                        width: '100px',
                                        height: '200px',
                                        transformOrigin: '0 0',
                                        transform:
                                            'matrix(1, 0, 0, 1, 200, 0) translateZ(-100px) rotateX(-90deg) rotateY(-180deg) rotateZ(-90deg)',
                                    }}
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="100"
                                        height="200"
                                        overflow="visible"
                                        style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                    >
                                        <g id="Faces - top">
                                            <rect
                                                width="100"
                                                height="200"
                                                stroke="black"
                                                strokeWidth="6"
                                                strokeLinejoin="bevel"
                                            />
                                            <rect
                                                id="Rectangle 34624836_3"
                                                width="100"
                                                height="200"
                                                fill="#FAFAFA"
                                                fillOpacity="0.4"
                                            />
                                        </g>
                                    </svg>
                                </div>
                                <div
                                    data-cube-face="shadow"
                                    style={{
                                        position: 'absolute',
                                        left: '0',
                                        top: '0',
                                        margin: '0',
                                        width: '200px',
                                        height: '100px',
                                        transformOrigin: '0 0',
                                        transform:
                                            'matrix(1, 0, 0, 1, 0, 200) rotateX(90deg) rotateY(180deg) rotateZ(-180deg)',
                                    }}
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="200"
                                        height="100"
                                        overflow="visible"
                                        style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                    >
                                        <g id="Faces - shadow">
                                            <rect
                                                width="200"
                                                height="100"
                                                stroke="black"
                                                strokeWidth="6"
                                                strokeLinejoin="bevel"
                                            />
                                            <rect id="Rectangle 34624836_4" width="200" height="100" fill="black" />
                                        </g>
                                    </svg>
                                </div>
                                <div
                                    data-cube-face="outer-bottom"
                                    style={{
                                        position: 'absolute',
                                        left: '0',
                                        top: '0',
                                        margin: '0',
                                        width: '200px',
                                        height: '100px',
                                        transformOrigin: '0 0',
                                        transform:
                                            'matrix(1, 0, 0, 1, 0, 200) rotateX(90deg) rotateY(180deg) rotateZ(-180deg)',
                                    }}
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="200"
                                        height="100"
                                        overflow="visible"
                                        style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                    >
                                        <g id="Faces - bottom">
                                            <rect
                                                width="200"
                                                height="100"
                                                stroke="black"
                                                strokeWidth="6"
                                                strokeLinejoin="bevel"
                                            />
                                            <rect
                                                id="Rectangle 34624836_5"
                                                width="200"
                                                height="100"
                                                fill="#D9D9D9"
                                                fillOpacity="0.2"
                                            />
                                        </g>
                                    </svg>
                                </div>
                                <div
                                    data-cube-face="outer-back"
                                    style={{
                                        position: 'absolute',
                                        left: '0',
                                        top: '0',
                                        margin: '0',
                                        width: '200px',
                                        height: '200px',
                                        transformOrigin: '0 0',
                                        transform:
                                            'matrix(1, 0, 0, 1, 200, 200) translateZ(-100px) rotateY(-180deg) rotateZ(-90deg)',
                                    }}
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="200"
                                        height="200"
                                        overflow="visible"
                                        style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                    >
                                        <g id="Faces - back">
                                            <rect
                                                width="200"
                                                height="200"
                                                stroke="black"
                                                strokeWidth="6"
                                                strokeLinejoin="bevel"
                                            />
                                            <rect
                                                id="Rectangle 34624836_6"
                                                width="200"
                                                height="200"
                                                fill="#D9D9D9"
                                                fillOpacity="0.2"
                                            />
                                        </g>
                                    </svg>
                                </div>
                                <div
                                    data-cube-face="outer-right"
                                    style={{
                                        position: 'absolute',
                                        left: '0',
                                        top: '0',
                                        margin: '0',
                                        width: '200px',
                                        height: '100px',
                                        transformOrigin: '0 0',
                                        transform: 'matrix(1, 0, 0, 1, 200, 200) rotateX(-90deg) rotateY(90deg)',
                                    }}
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="200"
                                        height="100"
                                        overflow="visible"
                                        style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                    >
                                        <g id="Faces - right">
                                            <rect
                                                width="200"
                                                height="100"
                                                stroke="black"
                                                strokeWidth="6"
                                                strokeLinejoin="bevel"
                                            />
                                            <rect
                                                id="Rectangle 34624836_7"
                                                width="200"
                                                height="100"
                                                fill="#D9D9D9"
                                                fillOpacity="0.2"
                                            />
                                        </g>
                                    </svg>
                                </div>
                                <div
                                    data-cube="inner"
                                    style={{
                                        position: 'absolute',
                                        left: '0',
                                        top: '0',
                                        margin: '0',
                                        width: '157.5px',
                                        height: '157.5px',
                                        transformOrigin: '0 0',
                                        transform:
                                            'matrix(1, 0, 0, 1, 21.25, 21.25) translate(50%, 50%) translateZ(-10.625px) translate(-50%, -50%)',
                                        transformStyle: 'preserve-3d',
                                    }}
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="157.5"
                                        height="157.5"
                                        overflow="visible"
                                        style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                    >
                                        <g id="Inner"></g>
                                    </svg>
                                    <div
                                        data-cube-face="inner-front"
                                        style={{
                                            position: 'absolute',
                                            left: '0',
                                            top: '0',
                                            margin: '0',
                                            width: '157.5px',
                                            height: '157.5px',
                                            transformOrigin: '0 0',
                                            transform:
                                                'matrix(1, 0, 0, 1, 0, 0) rotateX(-180deg) rotateY(-180deg) rotateZ(-180deg)',
                                        }}
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="157.5"
                                            height="157.5"
                                            overflow="visible"
                                            style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                        >
                                            <g id="Faces - front_2">
                                                <rect
                                                    x="3"
                                                    y="3"
                                                    width="151.5"
                                                    height="151.5"
                                                    stroke="black"
                                                    strokeWidth="6"
                                                    strokeLinejoin="bevel"
                                                />
                                                <rect
                                                    id="Rectangle 34624836_8"
                                                    width="157.5"
                                                    height="157.5"
                                                    fill="white"
                                                    fillOpacity="0.8"
                                                />
                                                {children}
                                            </g>
                                        </svg>
                                    </div>
                                    <div
                                        data-cube-face="inner-left"
                                        style={{
                                            position: 'absolute',
                                            left: '0',
                                            top: '0',
                                            margin: '0',
                                            width: '78.75px',
                                            height: '157.5px',
                                            transformOrigin: '0 0',
                                            transform: 'matrix(1, 0, 0, 1, 0, 0) translateZ(-78.75px) rotateY(-90deg)',
                                        }}
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="78.75"
                                            height="157.5"
                                            overflow="visible"
                                            style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                        >
                                            <g id="Faces - left_2">
                                                <rect
                                                    width="78.75"
                                                    height="157.5"
                                                    stroke="black"
                                                    strokeWidth="6"
                                                    strokeLinejoin="bevel"
                                                />
                                                <rect
                                                    id="Rectangle 34624836_9"
                                                    width="78.75"
                                                    height="157.5"
                                                    fill={color}
                                                    fillOpacity="0.8"
                                                />
                                            </g>
                                        </svg>
                                    </div>
                                    <div
                                        data-cube-face="inner-top"
                                        style={{
                                            position: 'absolute',
                                            left: '0',
                                            top: '0',
                                            margin: '0',
                                            width: '78.75px',
                                            height: '157.5px',
                                            transformOrigin: '0 0',
                                            transform:
                                                'matrix(1, 0, 0, 1, 157.5, 0) translateZ(-78.75px) rotateX(-90deg) rotateY(-180deg) rotateZ(-90deg)',
                                        }}
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="78.75"
                                            height="157.5"
                                            overflow="visible"
                                            style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                        >
                                            <g id="Faces - top_2">
                                                <rect
                                                    width="78.75"
                                                    height="157.5"
                                                    stroke="black"
                                                    strokeWidth="6"
                                                    strokeLinejoin="bevel"
                                                />
                                                <rect
                                                    id="Rectangle 34624836_10"
                                                    width="78.75"
                                                    height="157.5"
                                                    fill={color}
                                                    fillOpacity="0.8"
                                                />
                                            </g>
                                        </svg>
                                    </div>
                                    <div
                                        data-cube-face="inner-bottom"
                                        style={{
                                            position: 'absolute',
                                            left: '0',
                                            top: '0',
                                            margin: '0',
                                            width: '157.5px',
                                            height: '78.75px',
                                            transformOrigin: '0 0',
                                            transform:
                                                'matrix(1, 0, 0, 1, 0, 157.5) rotateX(90deg) rotateY(180deg) rotateZ(-180deg)',
                                        }}
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="157.5"
                                            height="78.75"
                                            overflow="visible"
                                            style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                        >
                                            <g id="Faces - bottom_2">
                                                <rect
                                                    width="157.5"
                                                    height="78.75"
                                                    stroke="black"
                                                    strokeWidth="6"
                                                    strokeLinejoin="bevel"
                                                />
                                                <rect
                                                    id="Rectangle 34624836_11"
                                                    width="157.5"
                                                    height="78.75"
                                                    fill={color}
                                                    fillOpacity="0.8"
                                                />
                                            </g>
                                        </svg>
                                    </div>
                                    <div
                                        data-cube-face="inner-back"
                                        style={{
                                            position: 'absolute',
                                            left: '0',
                                            top: '0',
                                            margin: '0',
                                            width: '157.5px',
                                            height: '157.5px',
                                            transformOrigin: '0 0',
                                            transform:
                                                'matrix(1, 0, 0, 1, 157.5, 157.5) translateZ(-78.75px) rotateY(-180deg) rotateZ(-90deg)',
                                        }}
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="157.5"
                                            height="157.5"
                                            overflow="visible"
                                            style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                        >
                                            <g id="Faces - back_2">
                                                <rect
                                                    width="157.5"
                                                    height="157.5"
                                                    stroke="black"
                                                    strokeWidth="6"
                                                    strokeLinejoin="bevel"
                                                />
                                                <rect
                                                    id="Rectangle 34624836_12"
                                                    width="157.5"
                                                    height="157.5"
                                                    fill={color}
                                                    fillOpacity="0.8"
                                                />
                                            </g>
                                        </svg>
                                    </div>
                                    <div
                                        data-cube-face="inner-right"
                                        style={{
                                            position: 'absolute',
                                            left: '0',
                                            top: '0',
                                            margin: '0',
                                            width: '157.5px',
                                            height: '78.75px',
                                            transformOrigin: '0 0',
                                            transform:
                                                'matrix(1, 0, 0, 1, 157.5, 157.5) rotateX(-90deg) rotateY(90deg)',
                                        }}
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="157.5"
                                            height="78.75"
                                            overflow="visible"
                                            style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                        >
                                            <g id="Faces - right_2">
                                                <rect
                                                    width="157.5"
                                                    height="78.75"
                                                    stroke="black"
                                                    strokeWidth="6"
                                                    strokeLinejoin="bevel"
                                                />
                                                <rect
                                                    id="Rectangle 34624836_13"
                                                    width="157.5"
                                                    height="78.75"
                                                    fill={color}
                                                    fillOpacity="0.8"
                                                />
                                            </g>
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </foreignObject>
                </g>
            </g>
            <defs>
                <clipPath id="clip0_291_280">
                    <rect width="350" height="350" fill="white" />
                </clipPath>
            </defs>
        </svg>
    );
}

function CubeThin({ children, color = '#3F81EA', ...props }: CubeProps) {
    return (
        <svg
            data-slot="cube-thin"
            width="350"
            height="350"
            viewBox="0 0 350 350"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            {...props}
        >
            <g id="Cube-thin">
                <g id="Frame">
                    <foreignObject x="0" y="0" width="350" height="350" overflow="visible" data-figma-3d="true">
                        <div style={{ position: 'relative', width: '350px', height: '350px' }}>
                            <div
                                data-cube="outer"
                                style={{
                                    position: 'absolute',
                                    left: '0',
                                    top: '0',
                                    margin: '0',
                                    width: '200px',
                                    height: '200px',
                                    transformOrigin: '0 0',
                                    transform:
                                        'matrix(1, 0, 0, 1, 128, 106) translate(50%, 50%) rotateX(-35.25deg) rotateY(45deg) translate(-50%, -50%)',
                                    transformStyle: 'preserve-3d',
                                }}
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="200"
                                    height="200"
                                    overflow="visible"
                                    style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                >
                                    <g id="Outer"></g>
                                </svg>
                                <div
                                    style={{
                                        position: 'absolute',
                                        left: '0',
                                        top: '0',
                                        margin: '0',
                                        width: '200px',
                                        height: '200px',
                                        transformOrigin: '0 0',
                                        transform:
                                            'matrix(1, 0, 0, 1, 0, 0) translateZ(-50px) rotateX(-180deg) rotateY(-180deg) rotateZ(-180deg)',
                                    }}
                                    data-cube-face="outer-front"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="200"
                                        height="200"
                                        overflow="visible"
                                        style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                    >
                                        <g id="Faces - front">
                                            <rect
                                                width="200"
                                                height="200"
                                                stroke="black"
                                                strokeWidth="6"
                                                strokeLinejoin="bevel"
                                            />
                                            <rect
                                                id="Rectangle 34624836"
                                                width="200"
                                                height="200"
                                                fill="white"
                                                fillOpacity="0.05"
                                            />
                                        </g>
                                    </svg>
                                </div>
                                <div
                                    style={{
                                        position: 'absolute',
                                        left: '0',
                                        top: '0',
                                        margin: '0',
                                        width: '50px',
                                        height: '200px',
                                        transformOrigin: '0 0',
                                        transform: 'matrix(1, 0, 0, 1, 0, 0) translateZ(-100px) rotateY(-90deg)',
                                    }}
                                    data-cube-face="outer-left"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="50"
                                        height="200"
                                        overflow="visible"
                                        style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                    >
                                        <g id="Faces - left">
                                            <rect
                                                width="50"
                                                height="200"
                                                stroke="black"
                                                strokeWidth="6"
                                                strokeLinejoin="bevel"
                                            />
                                            <rect
                                                id="Rectangle 34624836_2"
                                                width="50"
                                                height="200"
                                                fill="#808080"
                                                fillOpacity="0.3"
                                            />
                                        </g>
                                    </svg>
                                </div>
                                <div
                                    style={{
                                        position: 'absolute',
                                        left: '0',
                                        top: '0',
                                        margin: '0',
                                        width: '50px',
                                        height: '200px',
                                        transformOrigin: '0 0',
                                        transform:
                                            'matrix(1, 0, 0, 1, 200, 0) translateZ(-100px) rotateX(-90deg) rotateY(-180deg) rotateZ(-90deg)',
                                    }}
                                    data-cube-face="outer-top"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="50"
                                        height="200"
                                        overflow="visible"
                                        style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                    >
                                        <g id="Faces - top">
                                            <rect
                                                width="50"
                                                height="200"
                                                stroke="black"
                                                strokeWidth="6"
                                                strokeLinejoin="bevel"
                                            />
                                            <rect
                                                id="Rectangle 34624836_3"
                                                width="50"
                                                height="200"
                                                fill="#D9D9D9"
                                                fillOpacity="0.4"
                                            />
                                        </g>
                                    </svg>
                                </div>
                                <div
                                    style={{
                                        position: 'absolute',
                                        left: '0',
                                        top: '0',
                                        margin: '0',
                                        width: '200px',
                                        height: '50px',
                                        transformOrigin: '0 0',
                                        transform:
                                            'matrix(1, 0, 0, 1, 0, 200) translateZ(-50px) rotateX(90deg) rotateY(180deg) rotateZ(-180deg)',
                                    }}
                                    data-cube-face="shadow"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="200"
                                        height="50"
                                        overflow="visible"
                                        style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                    >
                                        <g id="Faces - shadow">
                                            <rect
                                                width="200"
                                                height="50"
                                                stroke="black"
                                                strokeWidth="6"
                                                strokeLinejoin="bevel"
                                            />
                                            <rect id="Rectangle 34624836_4" width="200" height="50" fill="black" />
                                        </g>
                                    </svg>
                                </div>
                                <div
                                    style={{
                                        position: 'absolute',
                                        left: '0',
                                        top: '0',
                                        margin: '0',
                                        width: '200px',
                                        height: '50px',
                                        transformOrigin: '0 0',
                                        transform:
                                            'matrix(1, 0, 0, 1, 0, 200) translateZ(-50px) rotateX(90deg) rotateY(180deg) rotateZ(-180deg)',
                                    }}
                                    data-cube-face="outer-bottom"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="200"
                                        height="50"
                                        overflow="visible"
                                        style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                    >
                                        <g id="Faces - bottom">
                                            <rect
                                                width="200"
                                                height="50"
                                                stroke="black"
                                                strokeWidth="6"
                                                strokeLinejoin="bevel"
                                            />
                                            <rect
                                                id="Rectangle 34624836_5"
                                                width="200"
                                                height="50"
                                                fill="#D9D9D9"
                                                fillOpacity="0.2"
                                            />
                                        </g>
                                    </svg>
                                </div>
                                <div
                                    style={{
                                        position: 'absolute',
                                        left: '0',
                                        top: '0',
                                        margin: '0',
                                        width: '200px',
                                        height: '200px',
                                        transformOrigin: '0 0',
                                        transform:
                                            'matrix(1, 0, 0, 1, 200, 200) translateZ(-100px) rotateY(-180deg) rotateZ(-90deg)',
                                    }}
                                    data-cube-face="outer-back"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="200"
                                        height="200"
                                        overflow="visible"
                                        style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                    >
                                        <g id="Faces - back">
                                            <rect
                                                width="200"
                                                height="200"
                                                stroke="black"
                                                strokeWidth="6"
                                                strokeLinejoin="bevel"
                                            />
                                            <rect
                                                id="Rectangle 34624836_6"
                                                width="200"
                                                height="200"
                                                fill="#D9D9D9"
                                                fillOpacity="0.2"
                                            />
                                        </g>
                                    </svg>
                                </div>
                                <div
                                    style={{
                                        position: 'absolute',
                                        left: '0',
                                        top: '0',
                                        margin: '0',
                                        width: '200px',
                                        height: '50px',
                                        transformOrigin: '0 0',
                                        transform:
                                            'matrix(1, 0, 0, 1, 200, 200) translateZ(-50px) rotateX(-90deg) rotateY(90deg)',
                                    }}
                                    data-cube-face="outer-right"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="200"
                                        height="50"
                                        overflow="visible"
                                        style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                    >
                                        <g id="Faces - right">
                                            <rect
                                                width="200"
                                                height="50"
                                                stroke="black"
                                                strokeWidth="6"
                                                strokeLinejoin="bevel"
                                            />
                                            <rect
                                                id="Rectangle 34624836_7"
                                                width="200"
                                                height="50"
                                                fill="#D9D9D9"
                                                fillOpacity="0.2"
                                            />
                                        </g>
                                    </svg>
                                </div>
                                <div
                                    style={{
                                        position: 'absolute',
                                        left: '0',
                                        top: '0',
                                        margin: '0',
                                        width: '200px',
                                        height: '200px',
                                        transformOrigin: '0 0',
                                        transform: 'matrix(1, 0, 0, 1, 0, 0)',
                                        transformStyle: 'preserve-3d',
                                    }}
                                    data-cube="inner"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="200"
                                        height="200"
                                        overflow="visible"
                                        style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                    >
                                        <g id="Inner"></g>
                                    </svg>
                                    <div
                                        style={{
                                            position: 'absolute',
                                            left: '0',
                                            top: '0',
                                            margin: '0',
                                            width: '200px',
                                            height: '200px',
                                            transformOrigin: '0 0',
                                            transform:
                                                'matrix(1, 0, 0, 1, 0, 0) translateZ(-75px) rotateX(-180deg) rotateY(-180deg) rotateZ(-180deg)',
                                        }}
                                        data-cube-face="inner-front"
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="200"
                                            height="200"
                                            overflow="visible"
                                            style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                        >
                                            <g id="Faces - front_2">
                                                <rect
                                                    width="200"
                                                    height="200"
                                                    stroke="black"
                                                    strokeWidth="6"
                                                    strokeLinejoin="bevel"
                                                />
                                                <rect
                                                    id="Rectangle 34624836_8"
                                                    width="200"
                                                    height="200"
                                                    fill={color}
                                                    fillOpacity="0.95"
                                                />
                                                {children}
                                            </g>
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </foreignObject>
                </g>
            </g>
            <defs>
                <clipPath id="clip0_291_297">
                    <rect width="350" height="350" fill="white" />
                </clipPath>
            </defs>
        </svg>
    );
}

function CubeFatTrans({ children, color = '#3F81EA', ...props }: CubeProps) {
    return (
        <svg width="350" height="350" viewBox="0 0 350 350" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
            <g id="Cube-fat-trans">
                <foreignObject x="0" y="0" width="350" height="350" overflow="visible" data-figma-3d="true">
                    <div style={{ position: 'relative', width: '350px', height: '350px' }}>
                        <div
                            style={{
                                position: 'absolute',
                                left: '0',
                                top: '0',
                                margin: '0',
                                width: '284px',
                                height: '328px',
                                transformOrigin: '0 0',
                                transform: 'matrix(1, 0, 0, 1, 33, 11)',
                                transformStyle: 'preserve-3d',
                            }}
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="284"
                                height="328"
                                overflow="visible"
                                style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                            >
                                <g id="frame"></g>
                            </svg>
                            <div
                                style={{
                                    position: 'absolute',
                                    left: '0',
                                    top: '0',
                                    margin: '0',
                                    width: '200px',
                                    height: '200px',
                                    transformOrigin: '0 0',
                                    transform:
                                        'matrix(1, 0, 0, 1, 42, 64) translate(50%, 50%) rotateX(-35.25deg) rotateY(45deg) translate(-50%, -50%)',
                                    transformStyle: 'preserve-3d',
                                }}
                                data-cube="outer"
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="200"
                                    height="200"
                                    overflow="visible"
                                    style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                >
                                    <g id="Outer"></g>
                                </svg>
                                <div
                                    style={{
                                        position: 'absolute',
                                        left: '0',
                                        top: '0',
                                        margin: '0',
                                        width: '200px',
                                        height: '200px',
                                        transformOrigin: '0 0',
                                        transform:
                                            'matrix(1, 0, 0, 1, 0, 0) translateZ(100px) rotateX(-180deg) rotateY(-180deg) rotateZ(-180deg)',
                                    }}
                                    data-cube-face="outer-front"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="200"
                                        height="200"
                                        overflow="visible"
                                        style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                    >
                                        <g id="Faces - front">
                                            <rect
                                                width="200"
                                                height="200"
                                                stroke="black"
                                                strokeOpacity="0.2"
                                                strokeWidth="6"
                                                strokeDasharray="12 12"
                                            />
                                            <rect
                                                id="Rectangle 34624836"
                                                width="200"
                                                height="200"
                                                fill="white"
                                                fillOpacity="0.05"
                                            />
                                        </g>
                                    </svg>
                                </div>
                                <div
                                    style={{
                                        position: 'absolute',
                                        left: '0',
                                        top: '0',
                                        margin: '0',
                                        width: '18.75px',
                                        height: '218.75px',
                                        transformOrigin: '0 0',
                                        transform: 'matrix(1, 0, 0, 1, 100, 0) translateZ(100px) rotateY(-90deg)',
                                        transformStyle: 'preserve-3d',
                                    }}
                                    data-cube-corner="outer-front"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="18.75"
                                        height="218.75"
                                        overflow="visible"
                                        style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                    >
                                        <g id="Corners - front"></g>
                                    </svg>
                                    <div
                                        style={{
                                            position: 'absolute',
                                            left: '0',
                                            top: '0',
                                            margin: '0',
                                            width: '18.75px',
                                            height: '18.75px',
                                            transformOrigin: '0 0',
                                            transform: 'matrix(1, 0, 0, 1, 0, 0) translateZ(-100px) rotateY(-90deg)',
                                        }}
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="18.75"
                                            height="18.75"
                                            overflow="visible"
                                            style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                        >
                                            <path
                                                id="top-left"
                                                d="M0 18.75V0L18.75 0"
                                                strokeWidth="6"
                                                strokeLinejoin="bevel"
                                                stroke="black"
                                            />
                                        </svg>
                                    </div>
                                    <div
                                        style={{
                                            position: 'absolute',
                                            left: '0',
                                            top: '0',
                                            margin: '0',
                                            width: '18.75px',
                                            height: '18.75px',
                                            transformOrigin: '0 0',
                                            transform:
                                                'matrix(1, 0, 0, 1, 0, 0) translateZ(100px) rotateY(-90deg) rotateZ(90deg)',
                                        }}
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="18.75"
                                            height="18.75"
                                            overflow="visible"
                                            style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                        >
                                            <path
                                                id="top-right"
                                                d="M0 18.75V0L18.75 0"
                                                strokeWidth="6"
                                                strokeLinejoin="bevel"
                                                stroke="black"
                                            />
                                        </svg>
                                    </div>
                                    <div
                                        style={{
                                            position: 'absolute',
                                            left: '0',
                                            top: '0',
                                            margin: '0',
                                            width: '18.75px',
                                            height: '18.75px',
                                            transformOrigin: '0 0',
                                            transform:
                                                'matrix(1, 0, 0, 1, 0, 200) translateZ(100px) rotateY(-90deg) rotateZ(180deg)',
                                        }}
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="18.75"
                                            height="18.75"
                                            overflow="visible"
                                            style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                        >
                                            <path
                                                id="bottom-right"
                                                d="M0 18.75V0L18.75 0"
                                                strokeWidth="6"
                                                strokeLinejoin="bevel"
                                                stroke="black"
                                            />
                                        </svg>
                                    </div>
                                    <div
                                        style={{
                                            position: 'absolute',
                                            left: '0',
                                            top: '0',
                                            margin: '0',
                                            width: '18.75px',
                                            height: '18.75px',
                                            transformOrigin: '0 0',
                                            transform:
                                                'matrix(1, 0, 0, 1, 0, 200) translateZ(-100px) rotateY(-90deg) rotateZ(-90deg)',
                                        }}
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="18.75"
                                            height="18.75"
                                            overflow="visible"
                                            style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                        >
                                            <path
                                                id="bottom-left"
                                                d="M0 18.75V0L18.75 0"
                                                strokeWidth="6"
                                                strokeLinejoin="bevel"
                                                stroke="black"
                                            />
                                        </svg>
                                    </div>
                                </div>
                                <div
                                    style={{
                                        position: 'absolute',
                                        left: '0',
                                        top: '0',
                                        margin: '0',
                                        width: '200px',
                                        height: '200px',
                                        transformOrigin: '0 0',
                                        transform: 'matrix(1, 0, 0, 1, 0, 0) translateZ(-100px) rotateY(-90deg)',
                                    }}
                                    data-cube-face="outer-left"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="200"
                                        height="200"
                                        overflow="visible"
                                        style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                    >
                                        <g id="Faces - left">
                                            <rect
                                                width="200"
                                                height="200"
                                                stroke="black"
                                                strokeOpacity="0.2"
                                                strokeWidth="6"
                                                strokeLinejoin="bevel"
                                                strokeDasharray="12 12"
                                            />
                                            <rect
                                                id="Rectangle 34624836_2"
                                                width="200"
                                                height="200"
                                                fill="#808080"
                                                fillOpacity="0.3"
                                            />
                                        </g>
                                    </svg>
                                </div>
                                <div
                                    style={{
                                        position: 'absolute',
                                        left: '0',
                                        top: '0',
                                        margin: '0',
                                        width: '18.75px',
                                        height: '218.75px',
                                        transformOrigin: '0 0',
                                        transform: 'matrix(1, 0, 0, 1, 0, 0)',
                                        transformStyle: 'preserve-3d',
                                    }}
                                    data-cube-corner="outer-left"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="18.75"
                                        height="218.75"
                                        overflow="visible"
                                        style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                    >
                                        <g id="Corners - left"></g>
                                    </svg>
                                    <div
                                        style={{
                                            position: 'absolute',
                                            left: '0',
                                            top: '0',
                                            margin: '0',
                                            width: '18.75px',
                                            height: '18.75px',
                                            transformOrigin: '0 0',
                                            transform: 'matrix(1, 0, 0, 1, 0, 0) translateZ(-100px) rotateY(-90deg)',
                                        }}
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="18.75"
                                            height="18.75"
                                            overflow="visible"
                                            style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                        >
                                            <path
                                                id="top-left_2"
                                                d="M0 18.75V0L18.75 0"
                                                strokeWidth="6"
                                                strokeLinejoin="bevel"
                                                stroke="black"
                                            />
                                        </svg>
                                    </div>
                                    <div
                                        style={{
                                            position: 'absolute',
                                            left: '0',
                                            top: '0',
                                            margin: '0',
                                            width: '18.75px',
                                            height: '18.75px',
                                            transformOrigin: '0 0',
                                            transform:
                                                'matrix(1, 0, 0, 1, 0, 0) translateZ(100px) rotateY(-90deg) rotateZ(90deg)',
                                        }}
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="18.75"
                                            height="18.75"
                                            overflow="visible"
                                            style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                        >
                                            <path
                                                id="top-right_2"
                                                d="M0 18.75V0L18.75 0"
                                                strokeWidth="6"
                                                strokeLinejoin="bevel"
                                                stroke="black"
                                            />
                                        </svg>
                                    </div>
                                    <div
                                        style={{
                                            position: 'absolute',
                                            left: '0',
                                            top: '0',
                                            margin: '0',
                                            width: '18.75px',
                                            height: '18.75px',
                                            transformOrigin: '0 0',
                                            transform:
                                                'matrix(1, 0, 0, 1, 0, 200) translateZ(100px) rotateY(-90deg) rotateZ(180deg)',
                                        }}
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="18.75"
                                            height="18.75"
                                            overflow="visible"
                                            style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                        >
                                            <path
                                                id="bottom-right_2"
                                                d="M0 18.75V0L18.75 0"
                                                strokeWidth="6"
                                                strokeLinejoin="bevel"
                                                stroke="black"
                                            />
                                        </svg>
                                    </div>
                                    <div
                                        style={{
                                            position: 'absolute',
                                            left: '0',
                                            top: '0',
                                            margin: '0',
                                            width: '18.75px',
                                            height: '18.75px',
                                            transformOrigin: '0 0',
                                            transform:
                                                'matrix(1, 0, 0, 1, 0, 200) translateZ(-100px) rotateY(-90deg) rotateZ(-90deg)',
                                        }}
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="18.75"
                                            height="18.75"
                                            overflow="visible"
                                            style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                        >
                                            <path
                                                id="bottom-left_2"
                                                d="M0 18.75V0L18.75 0"
                                                strokeWidth="6"
                                                strokeLinejoin="bevel"
                                                stroke="black"
                                            />
                                        </svg>
                                    </div>
                                </div>
                                <div
                                    style={{
                                        position: 'absolute',
                                        left: '0',
                                        top: '0',
                                        margin: '0',
                                        width: '200px',
                                        height: '200px',
                                        transformOrigin: '0 0',
                                        transform:
                                            'matrix(1, 0, 0, 1, 200, 0) translateZ(-100px) rotateX(-90deg) rotateY(-180deg) rotateZ(-90deg)',
                                    }}
                                    data-cube-face="outer-top"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="200"
                                        height="200"
                                        overflow="visible"
                                        style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                    >
                                        <g id="Faces - top">
                                            <rect
                                                width="200"
                                                height="200"
                                                stroke="black"
                                                strokeOpacity="0.2"
                                                strokeWidth="6"
                                                strokeLinejoin="bevel"
                                                strokeDasharray="12 12"
                                            />
                                            <rect
                                                id="Rectangle 34624836_3"
                                                width="200"
                                                height="200"
                                                fill="#FAFAFA"
                                                fillOpacity="0.4"
                                            />
                                        </g>
                                    </svg>
                                </div>
                                <div
                                    style={{
                                        position: 'absolute',
                                        left: '0',
                                        top: '0',
                                        margin: '0',
                                        width: '18.75px',
                                        height: '218.75px',
                                        transformOrigin: '0 0',
                                        transform: 'matrix(1, 0, 0, 1, 0, 0) rotateZ(-90deg)',
                                        transformStyle: 'preserve-3d',
                                    }}
                                    data-cube-corner="outer-top"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="18.75"
                                        height="218.75"
                                        overflow="visible"
                                        style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                    >
                                        <g id="Corners - top"></g>
                                    </svg>
                                    <div
                                        style={{
                                            position: 'absolute',
                                            left: '0',
                                            top: '0',
                                            margin: '0',
                                            width: '18.75px',
                                            height: '18.75px',
                                            transformOrigin: '0 0',
                                            transform: 'matrix(1, 0, 0, 1, 0, 0) translateZ(-100px) rotateY(-90deg)',
                                        }}
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="18.75"
                                            height="18.75"
                                            overflow="visible"
                                            style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                        >
                                            <path
                                                id="top-left_3"
                                                d="M0 18.75V0L18.75 0"
                                                strokeWidth="6"
                                                strokeLinejoin="bevel"
                                                stroke="black"
                                            />
                                        </svg>
                                    </div>
                                    <div
                                        style={{
                                            position: 'absolute',
                                            left: '0',
                                            top: '0',
                                            margin: '0',
                                            width: '18.75px',
                                            height: '18.75px',
                                            transformOrigin: '0 0',
                                            transform:
                                                'matrix(1, 0, 0, 1, 0, 0) translateZ(100px) rotateY(-90deg) rotateZ(90deg)',
                                        }}
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="18.75"
                                            height="18.75"
                                            overflow="visible"
                                            style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                        >
                                            <path
                                                id="top-right_3"
                                                d="M0 18.75V0L18.75 0"
                                                strokeWidth="6"
                                                strokeLinejoin="bevel"
                                                stroke="black"
                                            />
                                        </svg>
                                    </div>
                                    <div
                                        style={{
                                            position: 'absolute',
                                            left: '0',
                                            top: '0',
                                            margin: '0',
                                            width: '18.75px',
                                            height: '18.75px',
                                            transformOrigin: '0 0',
                                            transform:
                                                'matrix(1, 0, 0, 1, 0, 200) translateZ(100px) rotateY(-90deg) rotateZ(180deg)',
                                        }}
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="18.75"
                                            height="18.75"
                                            overflow="visible"
                                            style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                        >
                                            <path
                                                id="bottom-right_3"
                                                d="M0 18.75V0L18.75 0"
                                                strokeWidth="6"
                                                strokeLinejoin="bevel"
                                                stroke="black"
                                            />
                                        </svg>
                                    </div>
                                    <div
                                        style={{
                                            position: 'absolute',
                                            left: '0',
                                            top: '0',
                                            margin: '0',
                                            width: '18.75px',
                                            height: '18.75px',
                                            transformOrigin: '0 0',
                                            transform:
                                                'matrix(1, 0, 0, 1, 0, 200) translateZ(-100px) rotateY(-90deg) rotateZ(-90deg)',
                                        }}
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="18.75"
                                            height="18.75"
                                            overflow="visible"
                                            style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                        >
                                            <path
                                                id="bottom-left_3"
                                                d="M0 18.75V0L18.75 0"
                                                strokeWidth="6"
                                                strokeLinejoin="bevel"
                                                stroke="black"
                                            />
                                        </svg>
                                    </div>
                                </div>
                                <div
                                    style={{
                                        position: 'absolute',
                                        left: '0',
                                        top: '0',
                                        margin: '0',
                                        width: '200px',
                                        height: '200px',
                                        transformOrigin: '0 0',
                                        transform:
                                            'matrix(1, 0, 0, 1, 0, 200) translateZ(100px) rotateX(90deg) rotateY(180deg) rotateZ(-180deg)',
                                    }}
                                    data-cube-face="shadow"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="200"
                                        height="200"
                                        overflow="visible"
                                        style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                    >
                                        <g id="Faces - shadow">
                                            <rect
                                                width="200"
                                                height="200"
                                                stroke="black"
                                                strokeOpacity="0.2"
                                                strokeWidth="6"
                                                strokeLinejoin="bevel"
                                                strokeDasharray="12 12"
                                            />
                                            <rect id="Rectangle 34624836_4" width="200" height="200" fill="black" />
                                        </g>
                                    </svg>
                                </div>
                                <div
                                    style={{
                                        position: 'absolute',
                                        left: '0',
                                        top: '0',
                                        margin: '0',
                                        width: '200px',
                                        height: '200px',
                                        transformOrigin: '0 0',
                                        transform:
                                            'matrix(1, 0, 0, 1, 0, 200) translateZ(100px) rotateX(90deg) rotateY(180deg) rotateZ(-180deg)',
                                    }}
                                    data-cube-face="outer-bottom"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="200"
                                        height="200"
                                        overflow="visible"
                                        style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                    >
                                        <g id="Faces - bottom">
                                            <rect
                                                width="200"
                                                height="200"
                                                stroke="black"
                                                strokeOpacity="0.2"
                                                strokeWidth="6"
                                                strokeLinejoin="bevel"
                                                strokeDasharray="12 12"
                                            />
                                            <rect
                                                id="Rectangle 34624836_5"
                                                width="200"
                                                height="200"
                                                fill="#D9D9D9"
                                                fillOpacity="0.2"
                                            />
                                        </g>
                                    </svg>
                                </div>
                                <div
                                    style={{
                                        position: 'absolute',
                                        left: '0',
                                        top: '0',
                                        margin: '0',
                                        width: '18.75px',
                                        height: '218.75px',
                                        transformOrigin: '0 0',
                                        transform: 'matrix(1, 0, 0, 1, 0, 200) rotateZ(-90deg)',
                                        transformStyle: 'preserve-3d',
                                    }}
                                    data-cube-corner="outer-bottom"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="18.75"
                                        height="218.75"
                                        overflow="visible"
                                        style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                    >
                                        <g id="Corners - bottom"></g>
                                    </svg>
                                    <div
                                        style={{
                                            position: 'absolute',
                                            left: '0',
                                            top: '0',
                                            margin: '0',
                                            width: '18.75px',
                                            height: '18.75px',
                                            transformOrigin: '0 0',
                                            transform: 'matrix(1, 0, 0, 1, 0, 0) translateZ(-100px) rotateY(-90deg)',
                                        }}
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="18.75"
                                            height="18.75"
                                            overflow="visible"
                                            style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                        >
                                            <path
                                                id="top-left_4"
                                                d="M0 18.75V0L18.75 0"
                                                strokeWidth="6"
                                                strokeLinejoin="bevel"
                                                stroke="black"
                                            />
                                        </svg>
                                    </div>
                                    <div
                                        style={{
                                            position: 'absolute',
                                            left: '0',
                                            top: '0',
                                            margin: '0',
                                            width: '18.75px',
                                            height: '18.75px',
                                            transformOrigin: '0 0',
                                            transform:
                                                'matrix(1, 0, 0, 1, 0, 0) translateZ(100px) rotateY(-90deg) rotateZ(90deg)',
                                        }}
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="18.75"
                                            height="18.75"
                                            overflow="visible"
                                            style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                        >
                                            <path
                                                id="top-right_4"
                                                d="M0 18.75V0L18.75 0"
                                                strokeWidth="6"
                                                strokeLinejoin="bevel"
                                                stroke="black"
                                            />
                                        </svg>
                                    </div>
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="18.75"
                                        height="218.75"
                                        overflow="visible"
                                        style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                    >
                                        <foreignObject
                                            x="0"
                                            y="0"
                                            width="18.75"
                                            height="218.75"
                                            overflow="visible"
                                            data-figma-3d="true"
                                        >
                                            <div style={{ position: 'relative', width: '18.75px', height: '218.75px' }}>
                                                <div
                                                    style={{
                                                        position: 'absolute',
                                                        left: '0',
                                                        top: '0',
                                                        margin: '0',
                                                        width: '18.75px',
                                                        height: '18.75px',
                                                        transformOrigin: '0 0',
                                                        transform:
                                                            'matrix(1, 0, 0, 1, 0, 200) translateZ(100px) rotateY(-90deg) rotateZ(180deg)',
                                                    }}
                                                >
                                                    <svg
                                                        xmlns="http://www.w3.org/2000/svg"
                                                        width="18.75"
                                                        height="18.75"
                                                        overflow="visible"
                                                        style={{
                                                            position: 'absolute',
                                                            left: '0',
                                                            top: '0',
                                                            overflow: 'visible',
                                                        }}
                                                    >
                                                        <path
                                                            id="bottom-right_4"
                                                            d="M0 18.75V0L18.75 0"
                                                            strokeWidth="6"
                                                            strokeLinejoin="bevel"
                                                            stroke="black"
                                                        />
                                                    </svg>
                                                </div>
                                            </div>
                                        </foreignObject>
                                        <foreignObject
                                            x="0"
                                            y="0"
                                            width="18.75"
                                            height="218.75"
                                            overflow="visible"
                                            data-figma-3d="true"
                                        >
                                            <div style={{ position: 'relative', width: '18.75px', height: '218.75px' }}>
                                                <div
                                                    style={{
                                                        position: 'absolute',
                                                        left: '0',
                                                        top: '0',
                                                        margin: '0',
                                                        width: '18.75px',
                                                        height: '18.75px',
                                                        transformOrigin: '0 0',
                                                        transform:
                                                            'matrix(1, 0, 0, 1, 0, 200) translateZ(-100px) rotateY(-90deg) rotateZ(-90deg)',
                                                    }}
                                                >
                                                    <svg
                                                        xmlns="http://www.w3.org/2000/svg"
                                                        width="18.75"
                                                        height="18.75"
                                                        overflow="visible"
                                                        style={{
                                                            position: 'absolute',
                                                            left: '0',
                                                            top: '0',
                                                            overflow: 'visible',
                                                        }}
                                                    >
                                                        <path
                                                            id="bottom-left_4"
                                                            d="M0 18.75V0L18.75 0"
                                                            strokeWidth="6"
                                                            strokeLinejoin="bevel"
                                                            stroke="black"
                                                        />
                                                    </svg>
                                                </div>
                                            </div>
                                        </foreignObject>
                                    </svg>
                                </div>
                                <div
                                    style={{
                                        position: 'absolute',
                                        left: '0',
                                        top: '0',
                                        margin: '0',
                                        width: '200px',
                                        height: '200px',
                                        transformOrigin: '0 0',
                                        transform:
                                            'matrix(1, 0, 0, 1, 200, 200) translateZ(-100px) rotateY(-180deg) rotateZ(-90deg)',
                                    }}
                                    data-cube-face="outer-back"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="200"
                                        height="200"
                                        overflow="visible"
                                        style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                    >
                                        <g id="Faces - back">
                                            <rect
                                                width="200"
                                                height="200"
                                                stroke="black"
                                                strokeOpacity="0.2"
                                                strokeWidth="6"
                                                strokeLinejoin="bevel"
                                                strokeDasharray="12 12"
                                            />
                                            <rect
                                                id="Rectangle 34624836_6"
                                                width="200"
                                                height="200"
                                                fill="#D9D9D9"
                                                fillOpacity="0.2"
                                            />
                                        </g>
                                    </svg>
                                </div>
                                <div
                                    style={{
                                        position: 'absolute',
                                        left: '0',
                                        top: '0',
                                        margin: '0',
                                        width: '18.75px',
                                        height: '218.75px',
                                        transformOrigin: '0 0',
                                        transform: 'matrix(1, 0, 0, 1, 100, 0) translateZ(-100px) rotateY(-90deg)',
                                        transformStyle: 'preserve-3d',
                                    }}
                                    data-cube-corner="outer-back"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="18.75"
                                        height="218.75"
                                        overflow="visible"
                                        style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                    >
                                        <g id="Corners - back"></g>
                                    </svg>
                                    <div
                                        style={{
                                            position: 'absolute',
                                            left: '0',
                                            top: '0',
                                            margin: '0',
                                            width: '18.75px',
                                            height: '18.75px',
                                            transformOrigin: '0 0',
                                            transform: 'matrix(1, 0, 0, 1, 0, 0) translateZ(-100px) rotateY(-90deg)',
                                        }}
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="18.75"
                                            height="18.75"
                                            overflow="visible"
                                            style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                        >
                                            <path
                                                id="top-left_5"
                                                d="M0 18.75V0L18.75 0"
                                                strokeWidth="6"
                                                strokeLinejoin="bevel"
                                                stroke="black"
                                            />
                                        </svg>
                                    </div>
                                    <div
                                        style={{
                                            position: 'absolute',
                                            left: '0',
                                            top: '0',
                                            margin: '0',
                                            width: '18.75px',
                                            height: '18.75px',
                                            transformOrigin: '0 0',
                                            transform:
                                                'matrix(1, 0, 0, 1, 0, 0) translateZ(100px) rotateY(-90deg) rotateZ(90deg)',
                                        }}
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="18.75"
                                            height="18.75"
                                            overflow="visible"
                                            style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                        >
                                            <path
                                                id="top-right_5"
                                                d="M0 18.75V0L18.75 0"
                                                strokeWidth="6"
                                                strokeLinejoin="bevel"
                                                stroke="black"
                                            />
                                        </svg>
                                    </div>
                                    <div
                                        style={{
                                            position: 'absolute',
                                            left: '0',
                                            top: '0',
                                            margin: '0',
                                            width: '18.75px',
                                            height: '18.75px',
                                            transformOrigin: '0 0',
                                            transform:
                                                'matrix(1, 0, 0, 1, 0, 200) translateZ(100px) rotateY(-90deg) rotateZ(180deg)',
                                        }}
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="18.75"
                                            height="18.75"
                                            overflow="visible"
                                            style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                        >
                                            <path
                                                id="bottom-right_5"
                                                d="M0 18.75V0L18.75 0"
                                                strokeWidth="6"
                                                strokeLinejoin="bevel"
                                                stroke="black"
                                            />
                                        </svg>
                                    </div>
                                    <div
                                        style={{
                                            position: 'absolute',
                                            left: '0',
                                            top: '0',
                                            margin: '0',
                                            width: '18.75px',
                                            height: '18.75px',
                                            transformOrigin: '0 0',
                                            transform:
                                                'matrix(1, 0, 0, 1, 0, 200) translateZ(-100px) rotateY(-90deg) rotateZ(-90deg)',
                                        }}
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="18.75"
                                            height="18.75"
                                            overflow="visible"
                                            style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                        >
                                            <path
                                                id="bottom-left_5"
                                                d="M0 18.75V0L18.75 0"
                                                strokeWidth="6"
                                                strokeLinejoin="bevel"
                                                stroke="black"
                                            />
                                        </svg>
                                    </div>
                                </div>
                                <div
                                    style={{
                                        position: 'absolute',
                                        left: '0',
                                        top: '0',
                                        margin: '0',
                                        width: '200px',
                                        height: '200px',
                                        transformOrigin: '0 0',
                                        transform:
                                            'matrix(1, 0, 0, 1, 200, 200) translateZ(100px) rotateX(-90deg) rotateY(90deg)',
                                    }}
                                    data-cube-face="outer-right"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="200"
                                        height="200"
                                        overflow="visible"
                                        style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                    >
                                        <g id="Faces - right">
                                            <rect
                                                width="200"
                                                height="200"
                                                stroke="black"
                                                strokeOpacity="0.2"
                                                strokeWidth="6"
                                                strokeLinejoin="bevel"
                                                strokeDasharray="12 12"
                                            />
                                            <rect
                                                id="Rectangle 34624836_7"
                                                width="200"
                                                height="200"
                                                fill="#D9D9D9"
                                                fillOpacity="0.2"
                                            />
                                        </g>
                                    </svg>
                                </div>
                                <div
                                    style={{
                                        position: 'absolute',
                                        left: '0',
                                        top: '0',
                                        margin: '0',
                                        width: '18.75px',
                                        height: '218.75px',
                                        transformOrigin: '0 0',
                                        transform: 'matrix(1, 0, 0, 1, 200, 0)',
                                        transformStyle: 'preserve-3d',
                                    }}
                                    data-cube-corner="outer-right"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="18.75"
                                        height="218.75"
                                        overflow="visible"
                                        style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                    >
                                        <g id="Corners - right"></g>
                                    </svg>
                                    <div
                                        style={{
                                            position: 'absolute',
                                            left: '0',
                                            top: '0',
                                            margin: '0',
                                            width: '18.75px',
                                            height: '18.75px',
                                            transformOrigin: '0 0',
                                            transform: 'matrix(1, 0, 0, 1, 0, 0) translateZ(-100px) rotateY(-90deg)',
                                        }}
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="18.75"
                                            height="18.75"
                                            overflow="visible"
                                            style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                        >
                                            <path
                                                id="top-left_6"
                                                d="M0 18.75V0L18.75 0"
                                                strokeWidth="6"
                                                strokeLinejoin="bevel"
                                                stroke="black"
                                            />
                                        </svg>
                                    </div>
                                    <div
                                        style={{
                                            position: 'absolute',
                                            left: '0',
                                            top: '0',
                                            margin: '0',
                                            width: '18.75px',
                                            height: '18.75px',
                                            transformOrigin: '0 0',
                                            transform:
                                                'matrix(1, 0, 0, 1, 0, 0) translateZ(100px) rotateY(-90deg) rotateZ(90deg)',
                                        }}
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="18.75"
                                            height="18.75"
                                            overflow="visible"
                                            style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                        >
                                            <path
                                                id="top-right_6"
                                                d="M0 18.75V0L18.75 0"
                                                strokeWidth="6"
                                                strokeLinejoin="bevel"
                                                stroke="black"
                                            />
                                        </svg>
                                    </div>
                                    <div
                                        style={{
                                            position: 'absolute',
                                            left: '0',
                                            top: '0',
                                            margin: '0',
                                            width: '18.75px',
                                            height: '18.75px',
                                            transformOrigin: '0 0',
                                            transform:
                                                'matrix(1, 0, 0, 1, 0, 200) translateZ(100px) rotateY(-90deg) rotateZ(180deg)',
                                        }}
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="18.75"
                                            height="18.75"
                                            overflow="visible"
                                            style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                        >
                                            <path
                                                id="bottom-right_6"
                                                d="M0 18.75V0L18.75 0"
                                                strokeWidth="6"
                                                strokeLinejoin="bevel"
                                                stroke="black"
                                            />
                                        </svg>
                                    </div>
                                    <div
                                        style={{
                                            position: 'absolute',
                                            left: '0',
                                            top: '0',
                                            margin: '0',
                                            width: '18.75px',
                                            height: '18.75px',
                                            transformOrigin: '0 0',
                                            transform:
                                                'matrix(1, 0, 0, 1, 0, 200) translateZ(-100px) rotateY(-90deg) rotateZ(-90deg)',
                                        }}
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="18.75"
                                            height="18.75"
                                            overflow="visible"
                                            style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                        >
                                            <path
                                                id="bottom-left_6"
                                                d="M0 18.75V0L18.75 0"
                                                strokeWidth="6"
                                                strokeLinejoin="bevel"
                                                stroke="black"
                                            />
                                        </svg>
                                    </div>
                                </div>
                                <div
                                    style={{
                                        position: 'absolute',
                                        left: '0',
                                        top: '0',
                                        margin: '0',
                                        width: '157.5px',
                                        height: '157.5px',
                                        transformOrigin: '0 0',
                                        transform: 'matrix(1, 0, 0, 1, 21.25, 21.25)',
                                        transformStyle: 'preserve-3d',
                                    }}
                                    data-cube="inner"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="157.5"
                                        height="157.5"
                                        overflow="visible"
                                        style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                    >
                                        <g id="Inner"></g>
                                    </svg>
                                    <div
                                        style={{
                                            position: 'absolute',
                                            left: '0',
                                            top: '0',
                                            margin: '0',
                                            width: '157.5px',
                                            height: '157.5px',
                                            transformOrigin: '0 0',
                                            transform:
                                                'matrix(1, 0, 0, 1, 0, 0) translate(50%, 50%) rotateX(-180deg) rotateY(-135deg) rotateZ(-180deg) scaleY(1.225) translate(-50%, -50%)',
                                        }}
                                        data-cube-face="inner-front"
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="157.5"
                                            height="157.5"
                                            overflow="visible"
                                            style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                                        >
                                            <g id="Faces - front_2">
                                                <rect
                                                    id="Rectangle 34624836_8"
                                                    width="157.5"
                                                    height="157.5"
                                                    fill={color}
                                                    fillOpacity="0.8"
                                                />
                                                {children}
                                            </g>
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </foreignObject>
            </g>
        </svg>
    );
}

export { Cube, CubeFat, CubeFatTrans, CubeThick, CubeThin, CubeContent };
