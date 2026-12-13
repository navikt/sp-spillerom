import { z } from 'zod';

import { useRouteParams } from '@hooks/useRouteParams';
import { InntektsmeldingSchema } from '@schemas/inntektsmelding';
import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '@utils/queryKeys';

const InntektsmeldingerResponseSchema = z.array(InntektsmeldingSchema);

type InntektsmeldingerResponse = z.infer<typeof InntektsmeldingerResponseSchema>;

export function useInntektsmeldinger(yrkesaktivitetId: string) {
    const { pseudoId, behandlingId } = useRouteParams();

    return useQuery({
        queryKey: queryKeys.inntektsmeldinger(pseudoId, behandlingId, yrkesaktivitetId),
        queryFn: async (): Promise<InntektsmeldingerResponse> => {
            if (!pseudoId || !behandlingId || !yrkesaktivitetId) {
                throw new Error('PersonId, behandlingId og yrkesaktivitetId må være tilstede');
            }

            const response = await fetch(
                `/api/bakrommet/v1/${pseudoId}/behandlinger/${behandlingId}/yrkesaktivitet/${yrkesaktivitetId}/inntektsmeldinger`,
            );

            if (!response.ok) {
                throw new Error('Kunne ikke hente inntektsmeldinger');
            }

            const data = await response.json();
            return InntektsmeldingerResponseSchema.parse(data);
        },
        enabled: !!pseudoId && !!behandlingId && !!yrkesaktivitetId,
    });
}
