import { useRouteParams } from '@hooks/useRouteParams';
import { Yrkesaktivitet, yrkesaktivitetSchema } from '@schemas/yrkesaktivitet';
import { YrkesaktivitetKategorisering } from '@schemas/yrkesaktivitetKategorisering';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postAndParse } from '@utils/fetch';
import { invaliderYrkesaktivitetRelaterteQueries } from '@utils/queryInvalidation';

type MutationProps = {
    kategorisering: YrkesaktivitetKategorisering;
};

export function useOpprettYrkesaktivitet() {
    const { pseudoId, behandlingId } = useRouteParams();
    const queryClient = useQueryClient();

    return useMutation<Yrkesaktivitet, Error, MutationProps>({
        mutationFn: async ({ kategorisering }) => {
            return await postAndParse(
                `/api/bakrommet/v1/${pseudoId}/behandlinger/${behandlingId}/yrkesaktivitet`,
                yrkesaktivitetSchema,
                {
                    kategorisering,
                },
            );
        },
        onSuccess: () => {
            invaliderYrkesaktivitetRelaterteQueries(queryClient, pseudoId, behandlingId);
        },
    });
}
