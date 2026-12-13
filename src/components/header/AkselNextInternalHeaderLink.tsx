'use client';

import NextLink from 'next/link';
import React, { PropsWithChildren, ReactElement } from 'react';

import { InternalHeaderTitle } from '@navikt/ds-react/InternalHeader';

export function AkselNextInternalHeaderLink({ href, children }: PropsWithChildren<{ href: string }>): ReactElement {
    return (
        <InternalHeaderTitle as={NextLink} href={href}>
            {children}
        </InternalHeaderTitle>
    );
}
