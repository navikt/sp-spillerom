'use client';

import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import isBetween from 'dayjs/plugin/isBetween';
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter';
import isSameOrBefore from 'dayjs/plugin/isSameOrBefore';
import React, { PropsWithChildren, ReactElement, useState } from 'react';
import 'dayjs/locale/nb';

import { ThemeProvider } from '@components/ThemeProvider';
import { ToastProvider } from '@components/ToastProvider';
import { AnonymizationProvider } from '@components/anonymization/context';
import { MockSessionProvider } from '@components/providers/MockSessionProvider';
import { ShortcutProvider } from '@components/tastatursnarveier/context';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

dayjs.extend(isSameOrAfter);
dayjs.extend(isSameOrBefore);
dayjs.extend(isBetween);
dayjs.extend(customParseFormat);
dayjs.locale('nb');

export function Providers({ children }: PropsWithChildren): ReactElement {
    const [queryClient] = useState(
        () =>
            new QueryClient({
                defaultOptions: {
                    queries: {
                        /* Setting this to true causes the request to be immediately executed after initial
                           mount Even if the query had data hydrated from the server side render */
                        refetchOnMount: true, // Lar React Query refetche invalidated queries ved mount
                        refetchOnWindowFocus: false,
                        retry: 1, // Prøv på nytt én gang hvis en request feiler
                        staleTime: 5 * 60 * 1000, // Data er ferske i 5 minutter som standard
                    },
                },
            }),
    );

    return (
        <ThemeProvider>
            <AnonymizationProvider>
                <QueryClientProvider client={queryClient}>
                    <ShortcutProvider>
                        <ToastProvider>
                            <MockSessionProvider>{children}</MockSessionProvider>
                        </ToastProvider>
                    </ShortcutProvider>
                </QueryClientProvider>
            </AnonymizationProvider>
        </ThemeProvider>
    );
}
