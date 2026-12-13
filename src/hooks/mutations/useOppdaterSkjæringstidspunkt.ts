import { useRouteParams } from '@hooks/useRouteParams';
import { OppdaterSkjæringstidspunkt, Behandling, behandlingSchema } from '@schemas/behandling';
import { SkjæringstidspunktSchema } from '@schemas/skjæringstidspunkt';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ProblemDetailsError } from '@utils/ProblemDetailsError';
import { putAndParse } from '@utils/fetch';
import {
    invaliderAlleBehandlinger,
    invaliderBehandlinger,
    invaliderBehandlingHistorikk,
} from '@utils/queryInvalidation';

interface UseOppdaterSkjæringstidspunktProps {
    onSuccess?: () => void;
}

export function useOppdaterSkjæringstidspunkt({ onSuccess }: UseOppdaterSkjæringstidspunktProps = {}) {
    const { pseudoId, behandlingId } = useRouteParams();
    const queryClient = useQueryClient();

    return useMutation<Behandling, ProblemDetailsError, SkjæringstidspunktSchema>({
        mutationFn: async ({ saksbehandlingsperiodeId: behandlingId, skjæringstidspunkt }) =>
            putAndParse(
                `/api/bakrommet/v1/${pseudoId}/behandlinger/${behandlingId}/skjaeringstidspunkt`,
                behandlingSchema,
                { skjaeringstidspunkt: skjæringstidspunkt } as OppdaterSkjæringstidspunkt,
            ),
        onSuccess: async () => {
            // Invalidate all saksbehandlingsperioder caches
            await invaliderAlleBehandlinger(queryClient);
            await invaliderBehandlinger(queryClient, pseudoId);
            await invaliderBehandlingHistorikk(queryClient, pseudoId, behandlingId);

            // Kjør callback etter at cache invalidation er ferdig
            onSuccess?.();
        },
    });
}
