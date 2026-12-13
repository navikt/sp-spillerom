'use client';

import { ReactElement } from 'react';

import { Vilkårsvurdering } from '@/components/saksbilde/vilkårsvurdering/Vilkårsvurdering';
import { SaksbildePanel } from '@components/saksbilde/SaksbildePanel';

export function VilkårsvurderingTab({ value }: { value: string }): ReactElement {
    return (
        <SaksbildePanel value={value}>
            <Vilkårsvurdering />
        </SaksbildePanel>
    );
}
