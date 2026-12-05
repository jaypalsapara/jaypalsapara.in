import { cn } from 'cn';
import { ComponentProps, PropsWithChildren } from 'react';

export const cubeVariants = ['fat', 'thick', 'thin', 'trans'] as const;

type strokeProps = {
    width: number;
    color: string;
    opacity: number;
    dash?: string;
};

const defaultStroke: strokeProps = {
    width: 6,
    color: '#000',
    opacity: 1,
};

const trashStroke: strokeProps = { ...defaultStroke, opacity: 0.2, dash: '12 12' };
const cornerStroke: strokeProps = defaultStroke;

type faceProps = {
    name: string;
    width: number;
    height: number;
    transform: string;
    fill: string;
    opacity: number;
    stroke?: strokeProps;
    shadow?: boolean;
    corner?: strokeProps;
};

const face = (
    name: string,
    width: number,
    height: number,
    transform: string,
    fill: string,
    opacity: number,
    options: Pick<faceProps, 'stroke' | 'shadow' | 'corner'> = {},
): faceProps => ({
    name,
    width,
    height,
    transform,
    fill,
    opacity,
    ...options,
});

type cubeMatrixProps = {
    width: number;
    height: number;
    transform: string;
};

export type CubeVariant = (typeof cubeVariants)[number];

type variantConfig = {
    width: number;
    height: number;
    outer: {
        container: cubeMatrixProps;
        faces: faceProps[];
    };
    inner: {
        container: cubeMatrixProps;
        faces: faceProps[];
    };
};

const cubeConfig: Record<CubeVariant, variantConfig> = {
    fat: {
        width: 350,
        height: 350,
        outer: {
            container: {
                width: 200,
                height: 200,
                transform:
                    'matrix(1, 0, 0, 1, 75, 75) translate(50%, 50%) rotateX(var(--_outer-x,-35.25deg)) rotateY(var(--_outer-y,45deg)) translate(-50%, -50%)',
            },
            faces: [
                face(
                    'outer-front',
                    200,
                    200,
                    'matrix(1, 0, 0, 1, 0, 0) translateZ(100px) rotateX(-180deg) rotateY(-180deg) rotateZ(-180deg)',
                    '#fff',
                    0.05,
                    { stroke: defaultStroke },
                ),
                face(
                    'outer-left',
                    200,
                    200,
                    'matrix(1, 0, 0, 1, 0, 0) translateZ(-100px) rotateY(-90deg)',
                    '#808080',
                    0.3,
                    { stroke: defaultStroke },
                ),
                face(
                    'outer-top',
                    200,
                    200,
                    'matrix(1, 0, 0, 1, 200, 0) translateZ(-100px) rotateX(-90deg) rotateY(-180deg) rotateZ(-90deg)',
                    '#FAFAFA',
                    0.4,
                    { stroke: defaultStroke },
                ),
                face(
                    'shadow',
                    200,
                    200,
                    'matrix(1, 0, 0, 1, 0, 200) translateZ(100px) rotateX(90deg) rotateY(180deg) rotateZ(-180deg)',
                    '#000',
                    1,
                    { stroke: defaultStroke },
                ),
                face(
                    'outer-bottom',
                    200,
                    200,
                    'matrix(1, 0, 0, 1, 0, 200) translateZ(100px) rotateX(90deg) rotateY(180deg) rotateZ(-180deg)',
                    '#D9D9D9',
                    0.2,
                    { stroke: defaultStroke },
                ),
                face(
                    'outer-back',
                    200,
                    200,
                    'matrix(1, 0, 0, 1, 200, 200) translateZ(-100px) rotateY(-180deg) rotateZ(-90deg)',
                    '#D9D9D9',
                    0.2,
                    { stroke: defaultStroke },
                ),
                face(
                    'outer-right',
                    200,
                    200,
                    'matrix(1, 0, 0, 1, 200, 200) translateZ(100px) rotateX(-90deg) rotateY(90deg)',
                    '#D9D9D9',
                    0.2,
                    { stroke: defaultStroke },
                ),
            ],
        },
        inner: {
            container: {
                width: 157.5,
                height: 157.5,
                transform: 'matrix(1, 0, 0, 1, 21.25, 21.25)',
            },
            faces: [
                face(
                    'inner-front',
                    157.5,
                    157.5,
                    'matrix(1, 0, 0, 1, 0, 0) translateZ(78.75px) rotateX(-180deg) rotateY(-180deg) rotateZ(-180deg)',
                    'red',
                    0.8,
                    { stroke: defaultStroke },
                ),
                face(
                    'inner-left',
                    157.5,
                    157.5,
                    'matrix(1, 0, 0, 1, 0, 0) translateZ(-78.75px) rotateY(-90deg)',
                    'red',
                    0.8,
                    { stroke: defaultStroke },
                ),
                face(
                    'inner-top',
                    157.5,
                    157.5,
                    'matrix(1, 0, 0, 1, 157.5, 0) translateZ(-78.75px) rotateX(-90deg) rotateY(-180deg) rotateZ(-90deg)',
                    'red',
                    0.8,
                    { stroke: defaultStroke },
                ),
                face(
                    'inner-bottom',
                    157.5,
                    157.5,
                    'matrix(1, 0, 0, 1, 0, 157.5) translateZ(78.75px) rotateX(90deg) rotateY(180deg) rotateZ(-180deg)',
                    'red',
                    0.8,
                    { stroke: defaultStroke },
                ),
                face(
                    'inner-back',
                    157.5,
                    157.5,
                    'matrix(1, 0, 0, 1, 157.5, 157.5) translateZ(-78.75px) rotateY(-180deg) rotateZ(-90deg)',
                    'red',
                    0.8,
                    { stroke: defaultStroke },
                ),
                face(
                    'inner-right',
                    157.5,
                    157.5,
                    'matrix(1, 0, 0, 1, 157.5, 157.5) translateZ(78.75px) rotateX(-90deg) rotateY(90deg)',
                    'red',
                    0.8,
                    { stroke: defaultStroke },
                ),
            ],
        },
    },
    thick: {
        width: 350,
        height: 350,
        outer: {
            container: {
                width: 200,
                height: 200,
                transform:
                    'matrix(1, 0, 0, 1, 110.5, 95.5) translate(50%, 50%) rotateX(var(--_outer-x,-35.25deg)) rotateY(var(--_outer-y,45deg)) translate(-50%, -50%)',
            },
            faces: [
                face(
                    'outer-front',
                    200,
                    200,
                    'matrix(1, 0, 0, 1, 0, 0) rotateX(-180deg) rotateY(-180deg) rotateZ(-180deg)',
                    '#fff',
                    0.05,
                    { stroke: defaultStroke },
                ),
                face(
                    'outer-left',
                    100,
                    200,
                    'matrix(1, 0, 0, 1, 0, 0) translateZ(-100px) rotateY(-90deg)',
                    '#808080',
                    0.3,
                    { stroke: defaultStroke },
                ),
                face(
                    'outer-top',
                    100,
                    200,
                    'matrix(1, 0, 0, 1, 200, 0) translateZ(-100px) rotateX(-90deg) rotateY(-180deg) rotateZ(-90deg)',
                    '#FAFAFA',
                    0.4,
                    { stroke: defaultStroke },
                ),
                face(
                    'shadow',
                    200,
                    100,
                    'matrix(1, 0, 0, 1, 0, 200) rotateX(90deg) rotateY(180deg) rotateZ(-180deg)',
                    '#000',
                    1,
                    { stroke: defaultStroke },
                ),
                face(
                    'outer-bottom',
                    200,
                    100,
                    'matrix(1, 0, 0, 1, 0, 200) rotateX(90deg) rotateY(180deg) rotateZ(-180deg)',
                    '#D9D9D9',
                    0.2,
                    { stroke: defaultStroke },
                ),
                face(
                    'outer-back',
                    200,
                    200,
                    'matrix(1, 0, 0, 1, 200, 200) translateZ(-100px) rotateY(-180deg) rotateZ(-90deg)',
                    '#D9D9D9',
                    0.2,
                    { stroke: defaultStroke },
                ),
                face(
                    'outer-right',
                    200,
                    100,
                    'matrix(1, 0, 0, 1, 200, 200) rotateX(-90deg) rotateY(90deg)',
                    '#D9D9D9',
                    0.2,
                    { stroke: defaultStroke },
                ),
            ],
        },
        inner: {
            container: {
                width: 157.5,
                height: 157.5,
                transform:
                    'matrix(1, 0, 0, 1, 21.25, 21.25) translate(50%, 50%) translateZ(-10.625px) translate(-50%, -50%)',
            },
            faces: [
                face(
                    'inner-front',
                    157.5,
                    157.5,
                    'matrix(1, 0, 0, 1, 0, 0) rotateX(-180deg) rotateY(-180deg) rotateZ(-180deg)',
                    '#fff',
                    0.8,
                    { stroke: defaultStroke },
                ),
                face(
                    'inner-left',
                    78.75,
                    157.5,
                    'matrix(1, 0, 0, 1, 0, 0) translateZ(-78.75px) rotateY(-90deg)',
                    'red',
                    0.8,
                    { stroke: defaultStroke },
                ),
                face(
                    'inner-top',
                    78.75,
                    157.5,
                    'matrix(1, 0, 0, 1, 157.5, 0) translateZ(-78.75px) rotateX(-90deg) rotateY(-180deg) rotateZ(-90deg)',
                    'red',
                    0.8,
                    { stroke: defaultStroke },
                ),
                face(
                    'inner-bottom',
                    157.5,
                    78.75,
                    'matrix(1, 0, 0, 1, 0, 157.5) rotateX(90deg) rotateY(180deg) rotateZ(-180deg)',
                    'red',
                    0.8,
                    { stroke: defaultStroke },
                ),
                face(
                    'inner-back',
                    157.5,
                    157.5,
                    'matrix(1, 0, 0, 1, 157.5, 157.5) translateZ(-78.75px) rotateY(-180deg) rotateZ(-90deg)',
                    'red',
                    0.8,
                    { stroke: defaultStroke },
                ),
                face(
                    'inner-right',
                    157.5,
                    78.75,
                    'matrix(1, 0, 0, 1, 157.5, 157.5) rotateX(-90deg) rotateY(90deg)',
                    'red',
                    0.8,
                    { stroke: defaultStroke },
                ),
            ],
        },
    },
    thin: {
        width: 350,
        height: 350,
        outer: {
            container: {
                width: 200,
                height: 200,
                transform:
                    'matrix(1, 0, 0, 1, 128, 106) translate(50%, 50%) rotateX(var(--_outer-x,-35.25deg)) rotateY(var(--_outer-y,45deg)) translate(-50%, -50%)',
            },
            faces: [
                face(
                    'outer-front',
                    200,
                    200,
                    'matrix(1, 0, 0, 1, 0, 0) translateZ(-50px) rotateX(-180deg) rotateY(-180deg) rotateZ(-180deg)',
                    '#fff',
                    0.05,
                    { stroke: defaultStroke },
                ),
                face(
                    'outer-left',
                    50,
                    200,
                    'matrix(1, 0, 0, 1, 0, 0) translateZ(-100px) rotateY(-90deg)',
                    '#808080',
                    0.3,
                    { stroke: defaultStroke },
                ),
                face(
                    'outer-top',
                    50,
                    200,
                    'matrix(1, 0, 0, 1, 200, 0) translateZ(-100px) rotateX(-90deg) rotateY(-180deg) rotateZ(-90deg)',
                    '#D9D9D9',
                    0.4,
                    { stroke: defaultStroke },
                ),
                face(
                    'shadow',
                    200,
                    50,
                    'matrix(1, 0, 0, 1, 0, 200) translateZ(-50px) rotateX(90deg) rotateY(180deg) rotateZ(-180deg)',
                    '#000',
                    1,
                    { stroke: defaultStroke },
                ),
                face(
                    'outer-bottom',
                    200,
                    50,
                    'matrix(1, 0, 0, 1, 0, 200) translateZ(-50px) rotateX(90deg) rotateY(180deg) rotateZ(-180deg)',
                    '#D9D9D9',
                    0.2,
                    { stroke: defaultStroke },
                ),
                face(
                    'outer-back',
                    200,
                    200,
                    'matrix(1, 0, 0, 1, 200, 200) translateZ(-100px) rotateY(-180deg) rotateZ(-90deg)',
                    '#D9D9D9',
                    0.2,
                    { stroke: defaultStroke },
                ),
                face(
                    'outer-right',
                    200,
                    50,
                    'matrix(1, 0, 0, 1, 200, 200) translateZ(-50px) rotateX(-90deg) rotateY(90deg)',
                    '#D9D9D9',
                    0.2,
                    { stroke: defaultStroke },
                ),
            ],
        },
        inner: {
            container: {
                width: 200,
                height: 200,
                transform: 'matrix(1, 0, 0, 1, 0, 0)',
            },
            faces: [
                face(
                    'inner-front',
                    200,
                    200,
                    'matrix(1, 0, 0, 1, 0, 0) translateZ(-75px) rotateX(-180deg) rotateY(-180deg) rotateZ(-180deg)',
                    'red',
                    0.95,
                    { stroke: defaultStroke },
                ),
            ],
        },
    },
    trans: {
        width: 350,
        height: 350,
        outer: {
            container: {
                width: 200,
                height: 200,
                transform:
                    'matrix(1, 0, 0, 1, 75, 75) translate(50%, 50%) rotateX(var(--_outer-x,-35.25deg)) rotateY(var(--_outer-y,45deg)) translate(-50%, -50%)',
            },
            faces: [
                face(
                    'outer-front',
                    200,
                    200,
                    'matrix(1, 0, 0, 1, 0, 0) translateZ(100px) rotateX(-180deg) rotateY(-180deg) rotateZ(-180deg)',
                    '#fff',
                    0.05,
                    { stroke: trashStroke },
                ),
                face(
                    'outer-front',
                    200,
                    200,
                    'matrix(1, 0, 0, 1, 100, 0) translateZ(100px) rotateY(-90deg)',
                    'transparent',
                    1,
                    { corner: cornerStroke },
                ),
                face(
                    'outer-left',
                    200,
                    200,
                    'matrix(1, 0, 0, 1, 0, 0) translateZ(-100px) rotateY(-90deg)',
                    '#808080',
                    0.3,
                    { stroke: trashStroke },
                ),
                face('outer-left', 200, 200, 'matrix(1, 0, 0, 1, 0, 0)', 'transparent', 1, { corner: cornerStroke }),
                face(
                    'outer-top',
                    200,
                    200,
                    'matrix(1, 0, 0, 1, 200, 0) translateZ(-100px) rotateX(-90deg) rotateY(-180deg) rotateZ(-90deg)',
                    '#FAFAFA',
                    0.4,
                    { stroke: trashStroke },
                ),
                face('outer-top', 200, 200, 'matrix(1, 0, 0, 1, 0, 0) rotateZ(-90deg)', 'transparent', 1, {
                    corner: cornerStroke,
                }),
                face(
                    'shadow',
                    200,
                    200,
                    'matrix(1, 0, 0, 1, 0, 200) translateZ(100px) rotateX(90deg) rotateY(180deg) rotateZ(-180deg)',
                    '#000',
                    1,
                    { stroke: trashStroke },
                ),
                face(
                    'outer-bottom',
                    200,
                    200,
                    'matrix(1, 0, 0, 1, 0, 200) translateZ(100px) rotateX(90deg) rotateY(180deg) rotateZ(-180deg)',
                    '#D9D9D9',
                    0.2,
                    { stroke: trashStroke },
                ),
                face('outer-botom', 200, 200, 'matrix(1, 0, 0, 1, 0, 200) rotateZ(-90deg)', 'transparent', 1, {
                    corner: cornerStroke,
                }),
                face(
                    'outer-back',
                    200,
                    200,
                    'matrix(1, 0, 0, 1, 200, 200) translateZ(-100px) rotateY(-180deg) rotateZ(-90deg)',
                    '#D9D9D9',
                    0.2,
                    { stroke: trashStroke },
                ),
                face(
                    'outer-back',
                    200,
                    200,
                    'matrix(1, 0, 0, 1, 100, 0) translateZ(-100px) rotateY(-90deg)',
                    'transparent',
                    1,
                    {
                        corner: cornerStroke,
                    },
                ),
                face(
                    'outer-right',
                    200,
                    200,
                    'matrix(1, 0, 0, 1, 200, 200) translateZ(100px) rotateX(-90deg) rotateY(90deg)',
                    '#D9D9D9',
                    0.2,
                    { stroke: trashStroke },
                ),
                face('outer-right', 200, 200, 'matrix(1, 0, 0, 1, 200, 0)', 'transparent', 1, {
                    corner: cornerStroke,
                }),
            ],
        },
        inner: {
            container: {
                width: 157.5,
                height: 157.5,
                transform: 'matrix(1, 0, 0, 1, 21.25, 21.25)',
            },
            faces: [
                face(
                    'inner-front',
                    157.5,
                    157.5,
                    'matrix(1, 0, 0, 1, 0, 0) translate(50%, 50%) rotateX(-180deg) rotateY(-135deg) rotateZ(-180deg) scaleY(1.225) translate(-50%, -50%)',
                    'red',
                    0.8,
                    {},
                ),
            ],
        },
    },
};

interface Props extends ComponentProps<'svg'> {
    variant?: CubeVariant;
    visibleShadowOn?: 'auto' | 'hover';
}

function Cube({ variant = 'fat', style }: Props) {
    const config = cubeConfig[variant];
    return (
        <CubeBase config={config} style={style}>
            <CubeOuter config={config}>
                <CubeInner config={config} />
            </CubeOuter>
        </CubeBase>
    );
}

function CubeBase({
    config,
    children,
    style,
    visibleShadowOn = 'auto',
    className,
}: ComponentProps<'svg'> & Pick<Props, 'visibleShadowOn'> & { config: variantConfig }) {
    return (
        <svg
            data-slot="cube"
            width={config.width}
            height={config.height}
            viewBox={`0 0 ${config.width} ${config.height}`}
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={cn(
                'group/cube',
                '**:transition-all',
                'hover:**:data-[cube-face^=inner-]:-translate-y-5',
                'hover:**:data-[cube-face^=outer-]:-translate-y-5',
                'hover:**:data-[cube-corner^=outer-]:-translate-y-5',
                visibleShadowOn === 'hover'
                    ? '**:data-[cube-face=shadow]:opacity-0 **:data-[cube-face=shadow]:transition-opacity hover:**:data-[cube-face=shadow]:opacity-40'
                    : '',
                className,
            )}
            overflow={'visible'}
            style={style}
        >
            <g id={`cube`}>
                <g id="frame">
                    <foreignObject
                        x="0"
                        y="0"
                        width={config.width}
                        height={config.height}
                        overflow="visible"
                        data-figma-3d="true"
                    >
                        {children}
                    </foreignObject>
                </g>
            </g>
            <defs>
                <clipPath id="clip0_291_263">
                    <rect width={config.width} height={config.height} fill="white" />
                </clipPath>
            </defs>
        </svg>
    );
}

function CubeOuter({ config, children }: PropsWithChildren & { config: variantConfig }) {
    return (
        <div style={{ position: 'relative', width: `${config.width}px`, height: `${config.height}px` }}>
            <div
                data-cube="outer"
                style={{
                    position: 'absolute',
                    left: '0',
                    top: '0',
                    margin: '0',
                    width: `${config.outer.container.width}px`,
                    height: `${config.outer.container.height}px`,
                    transformOrigin: '0 0',
                    transform: config.outer.container.transform,
                    transformStyle: 'preserve-3d',
                }}
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={config.outer.container.width}
                    height={config.outer.container.width}
                    overflow="visible"
                    style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
                >
                    <g id="outer"></g>
                </svg>
                {config.outer.faces.map((face) =>
                    face.corner ? (
                        <CubeFaceCorner key={`corner-face-${face.name}`} config={face} />
                    ) : (
                        <CubeFace key={`face-${face.name}`} config={face} />
                    ),
                )}
                {children}
            </div>
        </div>
    );
}

function CubeInner({ config, children }: PropsWithChildren & { config: variantConfig }) {
    return (
        <div
            data-cube="inner"
            style={{
                position: 'absolute',
                left: '0',
                top: '0',
                margin: '0',
                width: `${config.inner.container.width}px`,
                height: `${config.inner.container.height}px`,
                transformOrigin: '0 0',
                transform: config.inner.container.transform,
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
                <g id="inner"></g>
            </svg>
            {config.inner.faces.map((face) => (
                <CubeFace
                    key={`face-${face.name}`}
                    config={face}
                    children={face.name === 'inner-front' ? children : undefined}
                />
            ))}
        </div>
    );
}

function CubeFace({ config, children }: PropsWithChildren & { config: faceProps }) {
    return (
        <div
            data-cube-face={config.name}
            style={{
                position: 'absolute',
                left: '0',
                top: '0',
                margin: '0',
                width: `${config.width}px`,
                height: `${config.height}px`,
                transformOrigin: '0 0',
                transform: config.transform,
            }}
        >
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width={config.width}
                height={config.height}
                overflow="visible"
                style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
            >
                <g id={config.name}>
                    {config.stroke && (
                        <rect
                            width={config.width}
                            height={config.height}
                            stroke={config.stroke.color}
                            strokeWidth={config.stroke.width}
                            strokeLinejoin="bevel"
                            strokeOpacity={config.stroke.opacity}
                            strokeDasharray={config.stroke.dash}
                        />
                    )}
                    <rect
                        id="Rectangle 34624836"
                        width={config.width}
                        height={config.height}
                        fill={config.fill}
                        fillOpacity={config.opacity}
                    />
                    {children}
                </g>
            </svg>
        </div>
    );
}

function CubeFaceCorner({ config }: { config: faceProps }) {
    return (
        <div
            data-cube-corner={config.name}
            style={{
                position: 'absolute',
                left: '0',
                top: '0',
                margin: '0',
                width: `${config.width}px`,
                height: `${config.height}px`,
                transformOrigin: '0 0',
                transform: config.transform,
                transformStyle: 'preserve-3d',
            }}
        >
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width={config.width}
                height={config.height}
                overflow="visible"
                style={{ position: 'absolute', left: '0', top: '0', overflow: 'visible' }}
            >
                <g id={`corner-${config.name}`}></g>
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
                        strokeWidth={config.corner?.width || 6}
                        strokeLinejoin="bevel"
                        stroke={config.corner?.color || 'black'}
                        strokeOpacity={config.corner?.opacity || 1}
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
                    transform: 'matrix(1, 0, 0, 1, 0, 0) translateZ(100px) rotateY(-90deg) rotateZ(90deg)',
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
                        strokeWidth={config.corner?.width || 6}
                        strokeLinejoin="bevel"
                        stroke={config.corner?.color || 'black'}
                        strokeOpacity={config.corner?.opacity || 1}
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
                    transform: 'matrix(1, 0, 0, 1, 0, 200) translateZ(100px) rotateY(-90deg) rotateZ(180deg)',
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
                        strokeWidth={config.corner?.width || 6}
                        strokeLinejoin="bevel"
                        stroke={config.corner?.color || 'black'}
                        strokeOpacity={config.corner?.opacity || 1}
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
                    transform: 'matrix(1, 0, 0, 1, 0, 200) translateZ(-100px) rotateY(-90deg) rotateZ(-90deg)',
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
                        strokeWidth={config.corner?.width || 6}
                        strokeLinejoin="bevel"
                        stroke={config.corner?.color || 'black'}
                        strokeOpacity={config.corner?.opacity || 1}
                    />
                </svg>
            </div>
        </div>
    );
}

export { Cube };
