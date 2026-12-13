import { TestpersonForFrontend, testpersonForFrontendSchema } from '@/schemas/testperson';
import { useQuery } from '@tanstack/react-query';
import { ProblemDetailsError } from '@utils/ProblemDetailsError';
import { fetchAndParse } from '@utils/fetch';
import { queryKeys } from '@utils/queryKeys';

export function useTestpersoner() {
    return useQuery<TestpersonForFrontend[], ProblemDetailsError>({
        queryKey: queryKeys.testpersoner(),
        queryFn: () => fetchAndParse(`/api/bakrommet/v1/demo/testpersoner`, testpersonForFrontendSchema.array()),
    });
}
