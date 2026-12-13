import { z } from 'zod/v4';

import { useRouteParams } from '@hooks/useRouteParams';
import { TilkommenInntektResponse, tilkommenInntektResponseSchema } from '@schemas/tilkommenInntekt';
import { useQuery } from '@tanstack/react-query';
import { fetchAndParse } from '@utils/fetch';
import { queryKeys } from '@utils/queryKeys';

export function useTilkommenInntekt(behandlingId?: string) {
    const { pseudoId, behandlingId: behandlingIdParam } = useRouteParams();
    const behandlingIdFaktisk = behandlingId ?? behandlingIdParam;

    return useQuery<TilkommenInntektResponse[], Error>({
        queryKey: queryKeys.tilkommenInntekt(pseudoId, behandlingIdFaktisk),
        queryFn: async () => {
            return await fetchAndParse(
                `/api/bakrommet/v1/${pseudoId}/behandlinger/${behandlingIdFaktisk}/tilkommeninntekt`,
                z.array(tilkommenInntektResponseSchema),
            );
        },
        enabled: Boolean(pseudoId && behandlingIdFaktisk),
    });
}
