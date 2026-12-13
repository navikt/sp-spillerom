import { z } from 'zod/v4';

import { useRouteParams } from '@hooks/useRouteParams';
import { BehandlingEndring, behandlingEndringSchema } from '@schemas/behandling';
import { useQuery } from '@tanstack/react-query';
import { ProblemDetailsError } from '@utils/ProblemDetailsError';
import { fetchAndParse } from '@utils/fetch';
import { queryKeys } from '@utils/queryKeys';

export function useBehandlingHistorikk() {
    const { pseudoId, behandlingId } = useRouteParams();

    return useQuery<BehandlingEndring[], ProblemDetailsError>({
        queryKey: queryKeys.behandlingHistorikk(pseudoId, behandlingId),
        queryFn: () =>
            fetchAndParse(
                `/api/bakrommet/v1/${pseudoId}/behandlinger/${behandlingId}/historikk`,
                z.array(behandlingEndringSchema),
            ),
        enabled: Boolean(pseudoId && behandlingId),
    });
}
