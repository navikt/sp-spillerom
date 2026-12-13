import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { z } from 'zod/v4';

import { useRouteParams } from '@hooks/useRouteParams';
import { Yrkesaktivitet, yrkesaktivitetSchema } from '@schemas/yrkesaktivitet';
import { useQuery } from '@tanstack/react-query';
import { ProblemDetailsError } from '@utils/ProblemDetailsError';
import { fetchAndParse } from '@utils/fetch';
import { queryKeys } from '@utils/queryKeys';

export function useYrkesaktivitet() {
    const { pseudoId, behandlingId } = useRouteParams();
    const router = useRouter();

    const query = useQuery<Yrkesaktivitet[], ProblemDetailsError>({
        queryKey: queryKeys.yrkesaktivitet(pseudoId, behandlingId),
        queryFn: () =>
            fetchAndParse(
                `/api/bakrommet/v1/${pseudoId}/behandlinger/${behandlingId}/yrkesaktivitet`,
                z.array(yrkesaktivitetSchema),
            ),
        select: sortByOrgnavn,
        enabled: !!pseudoId && !!behandlingId,
    });

    useEffect(() => {
        if (query.error && query.error.problem?.status === 404) {
            // Naviger til rot-nivået hvis API-et returnerer 404
            router.push('/');
        }
    }, [query.error, router]);

    return query;
}

export function sortByOrgnavn(data: Yrkesaktivitet[]): Yrkesaktivitet[] {
    return [...data].sort((a, b) => (a.orgnavn ?? '').localeCompare(b.orgnavn ?? '', 'nb'));
}
