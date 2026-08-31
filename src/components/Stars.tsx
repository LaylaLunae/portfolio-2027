import { useMemo } from 'react';
import { generateStars } from '../utils/stars';

type StarsProps = {
    count?: number;
    minSize?: number;
    maxSize?: number;
    margin?: number;
};

function Stars({ count = 25, minSize = 1, maxSize = 3, margin = 2 }: StarsProps) {
    const stars = useMemo(
        () => generateStars({ count, min_size: minSize, max_size: maxSize, margin, max_attempts: 500 }),
        [count, minSize, maxSize, margin],
    );

    return (
        <>
            {stars.map((star, index) => (
                <span
                    key={index}
                    style={{
                        position: 'absolute',
                        left: `${star.x}%`,
                        top: `${star.y}%`,
                        width: `${star.size}px`,
                        height: `${star.size}px`,
                        borderRadius: '50%',
                        backgroundColor: 'var(--white)',
                        opacity: 0.95,
                        transform: 'translate(-50%, -50%)',
                        pointerEvents: 'none',
                    }}
                />
            ))}
        </>
    );
}

export default Stars;
