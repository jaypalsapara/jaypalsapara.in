import { cn } from 'cn';
import { Fragment, cloneElement } from 'react';
import type { ComponentProps, CSSProperties, ReactElement, SVGProps } from 'react';

type CubeVariant = 'fat' | 'thick' | 'slim';

type FacesProps = {
    name: string;
    width: number;
    height: number;
    transform: string;
    fillColor: string;
    fillOpacity: number;
    strokeColor: string;
    strokeLineJoin: 'bevel' | 'miter' | 'round';
    strokeWidth?: number;
};

type CubeConfigProps = {
    width: number;
    height: number;
    /** Painted in order; the inner faces go between `back` and `front`. */
    outer: { back: FacesProps[]; front: FacesProps[] };
    inner: FacesProps[];
};

/* Isometric projections of a flat rect onto each plane of the cube */
const PLANES = {
    flat: '0.866025 0.5 -0.866025 0.5', // top, bottom
    side: '0.866025 0.5 0 1', // left, right
    face: '0.866025 -0.5 0 1', // front, back
};

const GREY = { fillColor: '#D4D4D4', fillOpacity: 0.45 };
const LIGHT = { fillColor: '#FAFAFA', fillOpacity: 0.5 };
const CLEAR = { fillColor: 'none', fillOpacity: 1 };
const RED = { fillColor: '#EA3F3F', fillOpacity: 1 };
const PINK = { fillColor: '#FFB9B9', fillOpacity: 1 };

function face(
    name: string,
    plane: keyof typeof PLANES,
    [width, height]: [number, number],
    [x, y]: [number, number],
    fill: Pick<FacesProps, 'fillColor' | 'fillOpacity'>,
    strokeWidth = 1,
): FacesProps {
    return {
        name,
        width,
        height,
        transform: `matrix(${PLANES[plane]} ${x} ${y})`,
        strokeColor: '#000000',
        strokeLineJoin: 'bevel',
        strokeWidth,
        ...fill,
    };
}

/* The outer shell follows one pattern for every depth */
function shell(depth: number, front: [number, number]): CubeConfigProps['outer'] {
    return {
        back: [
            face('bottom', 'flat', [depth, 256], [222.137, 256.5], GREY),
            face('right', 'side', [depth, 256], [222.137, 0.5], LIGHT),
            face('back', 'face', [256, 256], [0.433594, 128.5], GREY),
        ],
        front: [
            face('front', 'face', [256, 256], front, CLEAR),
            face('left', 'side', [depth, 256], [0.433594, 128.5], GREY),
            face('top', 'flat', [depth, 256], [222.137, 0.5], LIGHT),
        ],
    };
}

const fatCube: CubeConfigProps = {
    width: 445,
    height: 513,
    outer: shell(256, [222.137, 256.5]),
    inner: [
        face('bottom', 'flat', [206.4, 206.4], [222.137, 256.5], RED, 1.075),
        face('right', 'side', [206.4, 206.4], [222.137, 50.0996], RED, 1.075),
        face('back', 'face', [206.4, 206.4], [43.3867, 153.3], RED, 1.075),
        face('front', 'face', [206.4, 206.4], [222.137, 256.5], PINK, 1.075),
        face('left', 'side', [206.4, 206.4], [43.3867, 153.3], RED, 1.075),
        face('top', 'flat', [206.4, 206.4], [222.137, 50.0996], RED, 1.075),
    ],
};

const thickCube: CubeConfigProps = {
    width: 334,
    height: 449,
    outer: shell(128, [111.285, 192.502]),
    inner: [
        face('bottom', 'flat', [102.72, 205.44], [217.047, 253.562], RED),
        face('right', 'side', [102.72, 205.44], [217.047, 48.1221], RED),
        face('back', 'face', [205.44, 205.44], [39.1289, 150.843], RED),
        face('front', 'face', [205.44, 205.44], [128.086, 202.204], PINK),
        face('left', 'side', [102.72, 205.44], [39.1289, 150.843], RED),
        face('top', 'flat', [102.72, 205.44], [217.047, 48.1221], RED),
    ],
};

const slimCube: CubeConfigProps = {
    width: 278,
    height: 417,
    outer: shell(64, [55.8633, 160.5]),
    inner: [face('front', 'face', [256, 256], [28.1484, 144.5], PINK)],
};

const config: Record<CubeVariant, CubeConfigProps> = {
    fat: fatCube,
    thick: thickCube,
    slim: slimCube,
};

interface Props extends Omit<SVGProps<SVGSVGElement>, 'color'> {
    variant?: CubeVariant;
    /** Rendered length in px of the outer front face's vertical edge. */
    faceHeight?: number;
    /** Fill of the inner faces. */
    color?: string;
    /** Fill of the inner front face. */
    highlightColor?: string;
    strokeColor?: string;
    showShadow?: boolean;
    /** An <img>, <svg> or SVG component, fitted to the inner front face. */
    children?: ReactElement;
}

/* Sizes an <img>, <svg> or SVG component to fill the face */
function fitToFace(child: ReactElement) {
    const { style } = child.props as { style?: CSSProperties };
    return cloneElement(child as ReactElement<{ style?: CSSProperties }>, {
        style: { display: 'block', width: '100%', height: '100%', objectFit: 'contain', ...style },
    });
}

/* Vertical edge of the outer front face, in viewBox units (same for all variants) */
const FACE_EDGE = 256;

function Cube({
    variant = 'fat',
    faceHeight = 64,
    color,
    highlightColor,
    strokeColor,
    showShadow = true,
    className,
    children,
    ...svgProps
}: Props) {
    const matrix = config[variant];
    const floor = matrix.outer.back[0];
    const scale = faceHeight / FACE_EDGE;

    const renderFace = (
        { name, fillColor, strokeColor: stroke, strokeLineJoin, ...rect }: FacesProps,
        fill = fillColor,
    ) => <rect key={name} {...rect} fill={fill} stroke={strokeColor ?? stroke} strokeLinejoin={strokeLineJoin} />;

    return (
        <svg
            width={matrix.width * scale}
            height={matrix.height * scale}
            viewBox={`0 0 ${matrix.width} ${matrix.height}`}
            fill="none"
            aria-hidden="true"
            overflow="visible"
            className={cn('group/cube', className)}
            {...svgProps}
        >
            {showShadow && (
                <rect
                    className="opacity-0 transition-opacity group-hover/cube:opacity-80"
                    width={floor.width}
                    height={floor.height}
                    transform={floor.transform}
                    fill="black"
                />
            )}
            <g className="transition-transform will-change-transform group-hover/cube:translate-y-[-5%]">
                {matrix.outer.back.map((f) => renderFace(f))}
            </g>
            <g className="transition-transform will-change-transform group-hover/cube:translate-y-[-5%]">
                {matrix.inner.map((f) => {
                    const isFront = f.name === 'front';
                    return (
                        <Fragment key={f.name}>
                            {renderFace(f, (isFront ? highlightColor : color) ?? f.fillColor)}
                            {isFront && children && (
                                <g transform={f.transform}>
                                    {/* HTML box with the face's size; clips whatever overflows */}
                                    <foreignObject width={f.width} height={f.height}>
                                        {children}
                                    </foreignObject>
                                </g>
                            )}
                        </Fragment>
                    );
                })}
            </g>
            <g className="transition-transform will-change-transform group-hover/cube:translate-y-[-5%]">
                {matrix.outer.front.map((f) => renderFace(f))}
            </g>
        </svg>
    );
}

/* Wraps the child in a box that fills the face */
function CubeContent({
    children,
    className,
    ...props
}: Omit<ComponentProps<'div'>, 'children'> & {
    children: ReactElement;
}) {
    return (
        <div
            className={cn('flex size-full items-center justify-center overflow-hidden fill-black', className)}
            {...props}
        >
            {fitToFace(children)}
        </div>
    );
}

export { Cube, CubeContent };
export type { CubeVariant, Props as CubeProps };
