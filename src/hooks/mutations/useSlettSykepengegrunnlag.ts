import { useRouteParams } from '@hooks/useRouteParams';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ProblemDetailsError } from '@utils/ProblemDetailsError';
import { deleteNoContent } from '@utils/fetch';
import { invaliderBeregningsrelaterteQueries } from '@utils/queryInvalidation';

export function useSlettSykepengegrunnlag() {
    const { pseudoId, behandlingId } = useRouteParams();
    const queryClient = useQueryClient();

    return useMutation<void, ProblemDetailsError, void>({
        mutationFn: async () => {
            await deleteNoContent(`/api/bakrommet/v2/${pseudoId}/behandlinger/${behandlingId}/sykepengegrunnlag`);
        },
        onSuccess: () => {
            invaliderBeregningsrelaterteQueries(queryClient, pseudoId, behandlingId);
        },
    });
}
