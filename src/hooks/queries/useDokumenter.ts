import { z } from 'zod/v4';

import { Dokument, dokumentSchema } from '@/schemas/dokument';
import { useRouteParams } from '@hooks/useRouteParams';
import { useQuery } from '@tanstack/react-query';
import { fetchAndParse } from '@utils/fetch';
import { queryKeys } from '@utils/queryKeys';

export function useDokumenter() {
    const { pseudoId, behandlingId } = useRouteParams();

    return useQuery<Dokument[], Error>({
        queryKey: queryKeys.dokumenter(pseudoId, behandlingId),
        queryFn: () =>
            fetchAndParse(
                `/api/bakrommet/v1/${pseudoId}/behandlinger/${behandlingId}/dokumenter`,
                z.array(dokumentSchema),
            ),
        enabled: Boolean(pseudoId && behandlingId),
    });
}
