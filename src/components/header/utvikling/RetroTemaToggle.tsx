'use client';

import { useTheme } from 'next-themes';
import { ReactElement, useEffect, useState } from 'react';

import { CodeIcon } from '@navikt/aksel-icons';
import { Tooltip } from '@navikt/ds-react';
import { InternalHeaderButton } from '@navikt/ds-react/InternalHeader';

export function RetroTemaToggle(): ReactElement {
    const [wantsRetroTema, setWantsRetroTema] = useState(false);
    const { theme, setTheme } = useTheme();

    const isRetroTema = theme === 'dark' && wantsRetroTema;

    useEffect(() => {
        document.documentElement.classList.toggle('retro-tema', isRetroTema);
    }, [isRetroTema]);

    const handleRetroToggle = () => {
        if (theme !== 'dark' && !wantsRetroTema) {
            setTheme('dark');
            setWantsRetroTema(true);
        } else {
            setWantsRetroTema(!wantsRetroTema);
        }
    };

    return (
        <Tooltip content="Toggle retro tema">
            <InternalHeaderButton
                onClick={handleRetroToggle}
                aria-label="Toggle retro tema"
                className={
                    isRetroTema ? 'border-ax-meta-purple-700 bg-ax-meta-purple-700 text-ax-text-neutral-contrast' : ''
                }
            >
                <CodeIcon aria-hidden fontSize="1.5rem" />
            </InternalHeaderButton>
        </Tooltip>
    );
}
