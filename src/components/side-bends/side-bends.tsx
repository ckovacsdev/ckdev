import { lazy, Suspense, useEffect, useState } from 'react';
import './side-bends.css';

const ColorBends = lazy(() => import('../color-bends/ColorBends'));
const BOREALIS = [ '#1effa0', '#14c8b4', '#3a7bff' ];
const QUERY = '(min-width: 1000px) and (prefers-reduced-motion: no-preference)';

export const SideBends = () => {
    const [ enabled, setEnabled ] = useState(() => window.matchMedia(QUERY).matches);

    useEffect(() => {
        const query = window.matchMedia(QUERY);
        const update = () => setEnabled(query.matches);
        query.addEventListener('change', update);
        return () => query.removeEventListener('change', update);
    }, []);

    if (!enabled) {
        return null;
    }

    return (
        <div className='side-bends' aria-hidden='true'>
            <Suspense fallback={null}>
                <ColorBends
                    className='side-bends-canvas'
                    colors={BOREALIS}
                    speed={0.12}
                    mouseInfluence={0}
                    parallax={0}
                    noise={0}
                />
            </Suspense>
        </div>
    );
};
