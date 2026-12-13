import { z } from 'zod/v4';

import { Vilkaarsvurdering, vilkaarsvurderingSchema } from '@/schemas/vilkaarsvurdering';
import { ProblemDetailsError } from '@/utils/ProblemDetailsError';
import { useRouteParams } from '@hooks/useRouteParams';
import { useQuery } from '@tanstack/react-query';
import { fetchAndParse } from '@utils/fetch';
import { queryKeys } from '@utils/queryKeys';

export function useVilkaarsvurderinger() {
    const { pseudoId, behandlingId } = useRouteParams();

    return useQuery<Vilkaarsvurdering[], ProblemDetailsError>({
        queryKey: queryKeys.vilkaarsvurderinger(pseudoId, behandlingId),
        queryFn: () =>
            fetchAndParse(
                `/api/bakrommet/v1/${pseudoId}/behandlinger/${behandlingId}/vilkaarsvurdering`,
                z.array(vilkaarsvurderingSchema),
            ),
        enabled: !!pseudoId && !!behandlingId,
    });
}
