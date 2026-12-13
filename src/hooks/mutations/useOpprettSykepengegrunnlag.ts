import {
    SykepengegrunnlagResponse,
    sykepengegrunnlagResponseSchema,
    OpprettSykepengegrunnlagRequest,
} from '@/schemas/sykepengegrunnlag';
import { useRouteParams } from '@hooks/useRouteParams';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ProblemDetailsError } from '@utils/ProblemDetailsError';
import { postAndParse } from '@utils/fetch';
import { invaliderBeregningsrelaterteQueries } from '@utils/queryInvalidation';

export function useOpprettSykepengegrunnlag() {
    const { pseudoId, behandlingId } = useRouteParams();
    const queryClient = useQueryClient();

    return useMutation<SykepengegrunnlagResponse, ProblemDetailsError, OpprettSykepengegrunnlagRequest>({
        mutationFn: async (request) => {
            return await postAndParse(
                `/api/bakrommet/v2/${pseudoId}/behandlinger/${behandlingId}/sykepengegrunnlag`,
                sykepengegrunnlagResponseSchema,
                request,
            );
        },
        onSuccess: () => {
            invaliderBeregningsrelaterteQueries(queryClient, pseudoId, behandlingId);
        },
    });
}
