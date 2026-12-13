import React from 'react';

import { CheckmarkIcon } from '@navikt/aksel-icons';
import { BodyShort, HStack } from '@navikt/ds-react';

interface AvkryssetProps {
    tekst: string;
}

const Avkrysset = ({ tekst }: AvkryssetProps) => {
    return (
        <HStack gap="space-8" align="center">
            <CheckmarkIcon aria-hidden={true} className="h-4 min-h-4 w-4 min-w-4" title="Avkrysset" />
            <BodyShort size="small">{tekst}</BodyShort>
        </HStack>
    );
};

export default Avkrysset;
