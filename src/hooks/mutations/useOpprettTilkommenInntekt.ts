import { useRouter } from 'next/navigation';

import { useRouteParams } from '@hooks/useRouteParams';
import {
    tilkommenInntektResponseSchema,
    OpprettTilkommenInntektRequest,
    TilkommenInntektResponse,
} from '@schemas/tilkommenInntekt';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postAndParse } from '@utils/fetch';
import { invaliderTilkommenInntektRelaterteQueries } from '@utils/queryInvalidation';

export function useOpprettTilkommenInntekt() {
    const { pseudoId, behandlingId } = useRouteParams();
    const router = useRouter();
    const queryClient = useQueryClient();

    return useMutation<TilkommenInntektResponse, Error, OpprettTilkommenInntektRequest>({
        mutationFn: async (request) => {
            return await postAndParse(
                `/api/bakrommet/v1/${pseudoId}/behandlinger/${behandlingId}/tilkommeninntekt`,
                tilkommenInntektResponseSchema,
                request,
            );
        },
        onSuccess: (data) => {
            invaliderTilkommenInntektRelaterteQueries(queryClient, pseudoId, behandlingId);

            // Naviger til visningssiden
            router.push(`/person/${pseudoId}/${behandlingId}/tilkommen-inntekt/${data.id}`);
        },
    });
}
