import { Testscenario, testscenarioSchema } from '@/schemas/testscenario';
import { useQuery } from '@tanstack/react-query';
import { ProblemDetailsError } from '@utils/ProblemDetailsError';
import { fetchAndParse } from '@utils/fetch';
import { queryKeys } from '@utils/queryKeys';

export function useScenarioer() {
    return useQuery<Testscenario[], ProblemDetailsError>({
        queryKey: queryKeys.scenarioer(),
        queryFn: () => fetchAndParse(`/api/bakrommet/v1/demo/scenarioer`, testscenarioSchema.array()),
    });
}
