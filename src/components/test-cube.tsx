import ReactIcon from '@/assets/icons/react-icon';
import { Cube, CubeContent } from './cube';
import { memo } from 'react';

interface Props {}

const TestCube = memo(function TestCube({}: Props) {
    return (
        <div className="grid w-full grid-cols-3">
            <Cube variant="fat" color="#61DAFB" highlightColor="#fff" faceHeight={48}>
                <CubeContent>
                    <ReactIcon />
                </CubeContent>
            </Cube>
            <Cube variant="thick" color="#61DAFB" highlightColor="#fff" faceHeight={48}>
                <CubeContent>
                    <ReactIcon />
                </CubeContent>
            </Cube>
            <Cube variant="slim" color="#61DAFB" highlightColor="#fff" faceHeight={48}>
                <CubeContent>
                    <ReactIcon />
                </CubeContent>
            </Cube>
        </div>
    );
});

export { TestCube };
