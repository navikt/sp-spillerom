import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { z } from 'zod/v4';

import { usePersonRouteParams } from '@hooks/useRouteParams';
import { Behandling, behandlingSchema } from '@schemas/behandling';
import { useQuery } from '@tanstack/react-query';
import { ProblemDetailsError } from '@utils/ProblemDetailsError';
import { fetchAndParse } from '@utils/fetch';
import { queryKeys } from '@utils/queryKeys';

export function useAlleBehandlinger() {
    return useQuery<Behandling[], ProblemDetailsError>({
        queryKey: queryKeys.alleBehandlinger(),
        queryFn: () => fetchAndParse(`/api/bakrommet/v1/behandlinger`, z.array(behandlingSchema)),
    });
}

export function useBehandlinger() {
    const { pseudoId } = usePersonRouteParams();
    const router = useRouter();

    const query = useQuery<Behandling[], ProblemDetailsError>({
        queryKey: queryKeys.behandlinger(pseudoId),
        queryFn: () => fetchAndParse(`/api/bakrommet/v1/${pseudoId}/behandlinger`, z.array(behandlingSchema)),
        enabled: !!pseudoId,
    });

    useEffect(() => {
        if (query.error && query.error.problem?.status === 404) {
            // Naviger til rot-nivået hvis API-et returnerer 404
            router.push('/');
        }
    }, [query.error, router]);

    return query;
}
