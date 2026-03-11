'use client';

import React, { createContext, useContext, useState, useEffect, Suspense } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import LoadingSpinner from '@/components/ui/LoadingSpinner';

const LoadingContext = createContext({
    isLoading: false,
    setIsLoading: (val: boolean) => { }
});

export const useLoading = () => useContext(LoadingContext);

function LoadingHandler() {
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const { setIsLoading } = useLoading();

    useEffect(() => {
        setIsLoading(false);
    }, [pathname, searchParams, setIsLoading]);

    return null;
}

export function LoadingProvider({ children }: { children: React.ReactNode }) {
    const [isLoading, setIsLoading] = useState(false);

    return (
        <LoadingContext.Provider value={{ isLoading, setIsLoading }}>
            <Suspense fallback={null}>
                <LoadingHandler />
            </Suspense>
            {isLoading && <LoadingSpinner />}
            {children}
        </LoadingContext.Provider>
    );
}
