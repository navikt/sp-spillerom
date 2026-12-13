import { useRouter } from 'next/navigation';

import { useRouteParams } from '@hooks/useRouteParams';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ProblemDetailsError } from '@utils/ProblemDetailsError';
import { deleteNoContent } from '@utils/fetch';
import { invaliderTilkommenInntektRelaterteQueries } from '@utils/queryInvalidation';

export function useSlettTilkommenInntekt() {
    const { pseudoId, behandlingId } = useRouteParams();
    const router = useRouter();
    const queryClient = useQueryClient();

    return useMutation<void, ProblemDetailsError, { tilkommenInntektId: string; begrunnelse: string }>({
        mutationFn: async ({ tilkommenInntektId }) => {
            await deleteNoContent(
                `/api/bakrommet/v1/${pseudoId}/behandlinger/${behandlingId}/tilkommeninntekt/${tilkommenInntektId}`,
            );
        },
        onSuccess: () => {
            void invaliderTilkommenInntektRelaterteQueries(queryClient, pseudoId, behandlingId);

            // Naviger tilbake til hovedsiden for saksbehandlingsperioden
            router.push(`/person/${pseudoId}/${behandlingId}`);
        },
    });
}
