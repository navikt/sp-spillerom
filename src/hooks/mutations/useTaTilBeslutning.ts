import { useRouteParams } from '@hooks/useRouteParams';
import { Behandling, behandlingSchema } from '@schemas/behandling';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ProblemDetailsError } from '@utils/ProblemDetailsError';
import { postAndParse } from '@utils/fetch';
import { invaliderSaksbehandlingsperiodeStatusQueries } from '@utils/queryInvalidation';

interface MutationProps {
    behandlingId: string;
}

export function useTaTilBeslutning() {
    const { pseudoId, behandlingId } = useRouteParams();
    const queryClient = useQueryClient();

    return useMutation<Behandling, ProblemDetailsError, MutationProps>({
        mutationFn: async ({ behandlingId }) =>
            postAndParse(
                `/api/bakrommet/v1/${pseudoId}/behandlinger/${behandlingId}/tatilbeslutning`,
                behandlingSchema,
                {},
            ),
        onSuccess: async () => {
            await invaliderSaksbehandlingsperiodeStatusQueries(queryClient, pseudoId, behandlingId);
        },
    });
}
