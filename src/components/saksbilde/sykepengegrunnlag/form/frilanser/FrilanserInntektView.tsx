import React, { ReactElement } from 'react';

import { BodyShort, HStack, Tag, VStack } from '@navikt/ds-react';

import { AinntektInntektDataView } from '@components/saksbilde/sykepengegrunnlag/form/ainntekt/AinntektInntektDataView';
import { InntektRequestFor } from '@components/saksbilde/sykepengegrunnlag/form/defaultValues';
import { frilanserSkjønnsfastsettelseÅrsakLabels } from '@components/saksbilde/sykepengegrunnlag/form/frilanser/FrilanserInntektFormFields';
import { InntektData } from '@schemas/inntektData';
import { formaterBeløpKroner } from '@schemas/pengerUtils';
import { SykepengegrunnlagBase } from '@schemas/sykepengegrunnlag';

type FrilanserInntektViewProps = {
    inntektRequest?: InntektRequestFor<'FRILANSER'>;
    inntektData?: InntektData | null;
    sykepengegrunnlag?: SykepengegrunnlagBase | null;
};

export function FrilanserInntektView({ inntektRequest, inntektData }: FrilanserInntektViewProps): ReactElement {
    const inntektRequestData = inntektRequest?.data;

    if (!inntektRequestData) {
        return (
            <VStack gap="space-8" className="w-fit">
                <BodyShort weight="semibold">Årsinntekt</BodyShort>
                <BodyShort className="text-right">-</BodyShort>
            </VStack>
        );
    }

    if (inntektData?.inntektstype === 'FRILANSER_AINNTEKT') {
        return <AinntektInntektDataView inntektData={inntektData} />;
    }

    if (inntektRequestData.type == 'SKJONNSFASTSETTELSE') {
        const { årsinntekt, årsak, begrunnelse } = inntektRequestData;

        return (
            <>
                {årsinntekt && (
                    <VStack gap="space-4">
                        <BodyShort weight="semibold">Årsinntekt</BodyShort>
                        <HStack gap="space-8">
                            <BodyShort className="w-[103px] text-right">{formaterBeløpKroner(årsinntekt)}</BodyShort>
                            <Tag data-color="neutral" variant="outline" size="xsmall">
                                skjønnsfastsatt
                            </Tag>
                        </HStack>
                    </VStack>
                )}
                {årsak && (
                    <VStack gap="space-4">
                        <BodyShort weight="semibold">Årsak</BodyShort>
                        <BodyShort>{frilanserSkjønnsfastsettelseÅrsakLabels[årsak]}</BodyShort>
                    </VStack>
                )}
                {begrunnelse && (
                    <VStack gap="space-4">
                        <BodyShort weight="semibold">Begrunnelse</BodyShort>
                        <BodyShort>{begrunnelse}</BodyShort>
                    </VStack>
                )}
            </>
        );
    }
    return <></>;
}
