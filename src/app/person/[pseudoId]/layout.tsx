import { PropsWithChildren, ReactElement } from 'react';

import { PageBlock } from '@navikt/ds-react/Page';

import { DokumentVisningProvider } from '@/app/person/[pseudoId]/dokumentVisningContext';
import { PersonHeader } from '@components/personheader/PersonHeader';
import { Høyremeny } from '@components/sidemenyer/høyremeny/Høyremeny';
import { Venstremeny } from '@components/sidemenyer/venstremeny/Venstremeny';
import { Tidslinje } from '@components/tidslinje/Tidslinje';

export default async function PersonLayout({ children }: PropsWithChildren): Promise<ReactElement> {
    return (
        <PageBlock as="main">
            <PersonHeader />
            <Tidslinje />
            <div className="flex min-h-[calc(100vh-18rem)] max-w-full overflow-hidden">
                <Venstremeny />
                <DokumentVisningProvider>
                    <div className="min-w-0 flex-1 overflow-x-auto">{children}</div>
                    <Høyremeny />
                </DokumentVisningProvider>
            </div>
        </PageBlock>
    );
}
