import type { AxiosRequestConfig } from 'axios';
import { useCallback, useEffect, useEffectEvent, useReducer, useState } from 'react';
import { api } from '../_lib/axios';

export type UseFetchOptions = Omit<AxiosRequestConfig, 'signal' | 'url'> & {
    /** Skip the request while false. Defaults to true. */
    enabled?: boolean;
};

export type UseFetchResult<T> = {
    data: T | null;
    error: Error | null;
    isLoading: boolean;
    refetch: () => void;
};

type FetchState<T> = {
    key: string;
    url: string | null;
    data: T | null;
    error: Error | null;
    isLoading: boolean;
};

type FetchAction<T> =
    | { type: 'start'; key: string; url: string }
    | { type: 'success'; key: string; data: T }
    | { type: 'error'; key: string; error: Error };

function fetchReducer<T>(state: FetchState<T>, action: FetchAction<T>): FetchState<T> {
    switch (action.type) {
        case 'start':
            return {
                key: action.key,
                url: action.url,
                data: state.url === action.url ? state.data : null,
                error: null,
                isLoading: true,
            };
        case 'success':
            return { ...state, key: action.key, data: action.data, error: null, isLoading: false };
        case 'error':
            return { ...state, key: action.key, error: action.error, isLoading: false };
    }
}

/**
 * Fetch JSON with axios, returning loading/error state, abort handling, and refetching.
 * Pass a null/undefined URL or `enabled: false` to skip the request.
 *
 * Changing request config (headers, method, params, etc.) does not start a new request by
 * itself; change the URL, toggle `enabled`, or call `refetch()` after changing it.
 *
 * @example
 * const { data, error, isLoading, refetch } = useFetch<Product[]>('/api/products');
 */
export function useFetch<T>(url: string | null | undefined, options?: UseFetchOptions): UseFetchResult<T> {
    const [reloadKey, setReloadKey] = useState(0);
    const enabled = options?.enabled ?? true;
    const requestUrl = url ? url : null;
    const canFetch = enabled && requestUrl !== null;
    const requestKey = `${requestUrl ?? ''}|${enabled ? '1' : '0'}|${reloadKey}`;

    const [state, dispatch] = useReducer(fetchReducer<T>, {
        key: '',
        url: null,
        data: null,
        error: null,
        isLoading: false,
    });

    const getRequestConfig = useEffectEvent((): AxiosRequestConfig => {
        const init: UseFetchOptions = { ...options };
        delete init.enabled;
        return init;
    });

    useEffect(() => {
        if (!canFetch || !requestUrl) {
            return;
        }

        const controller = new AbortController();
        dispatch({ type: 'start', key: requestKey, url: requestUrl });

        api.request<T>({ ...getRequestConfig(), url: requestUrl, signal: controller.signal })
            .then((response) => {
                if (!controller.signal.aborted) {
                    dispatch({ type: 'success', key: requestKey, data: response.data?.products });
                }
            })
            .catch((error: unknown) => {
                if (!controller.signal.aborted) {
                    dispatch({
                        type: 'error',
                        key: requestKey,
                        error: error instanceof Error ? error : new Error('Request failed.'),
                    });
                }
            });

        return () => controller.abort();
    }, [canFetch, requestUrl, requestKey]);

    const refetch = useCallback(() => {
        setReloadKey((key) => key + 1);
    }, []);

    const isCurrent = state.key === requestKey;

    return {
        data: isCurrent && state.url === requestUrl ? state.data : null,
        error: isCurrent ? state.error : null,
        isLoading: canFetch && (isCurrent ? state.isLoading : true),
        refetch,
    };
}
