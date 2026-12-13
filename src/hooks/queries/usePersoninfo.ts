import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

import { Personinfo, personinfoSchema } from '@/schemas/personinfo';
import { usePersonRouteParams } from '@hooks/useRouteParams';
import { useQuery } from '@tanstack/react-query';
import { ProblemDetailsError } from '@utils/ProblemDetailsError';
import { fetchAndParse } from '@utils/fetch';
import { queryKeys } from '@utils/queryKeys';

export function usePersoninfo() {
    const { pseudoId } = usePersonRouteParams();
    const router = useRouter();

    const query = useQuery<Personinfo, ProblemDetailsError>({
        queryKey: queryKeys.personinfo(pseudoId),
        queryFn: () => fetchAndParse(`/api/bakrommet/v1/${pseudoId}/personinfo`, personinfoSchema),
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
