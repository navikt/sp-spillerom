'use client';

import { ThemeProvider as NextThemesProvider } from 'next-themes';
import React, { ReactNode } from 'react';

interface ThemeProviderProps {
    children: ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
    return (
        <NextThemesProvider
            attribute="class"
            enableSystem={true}
            defaultTheme="system"
            disableTransitionOnChange={false}
        >
            {children}
        </NextThemesProvider>
    );
}
