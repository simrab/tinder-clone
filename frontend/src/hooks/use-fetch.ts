import { useErrorStore } from '@/state/error.state';
import { useNotificationStore } from '@/state/notification.state';
import { useCallback, useEffect, useState } from 'react';
import { useStore } from 'zustand/react';
import { type FetchDataProps } from '../types/api.type';
import {
  defaults,
  ResponseStatus,
  type ResponseStatusType,
} from '../utils/api';

function useFetchData<
  T,
  B extends Record<string, unknown> = Record<string, unknown>,
>({
  url,
  method,
  body,
  useExternalUrl = false,
  skipInitialFetch = false,
}: FetchDataProps<B>) {
  const [data, setData] = useState<T | null>(null);
  const [status, setStatus] = useState<ResponseStatusType>(
    ResponseStatus.LOADING
  );
  const setError = useStore(useErrorStore, (state) => state.setError);
  const setNotification = useStore(
    useNotificationStore,
    (state) => state.setNotification
  );
  const fetchData = useCallback(
    async (body?: B) => {
      const params = {
        headers: defaults.headers(),
        method,
      };
      if (body) {
        Object.assign(params, { body: JSON.stringify(body) });
      }
      const urlFormatted = useExternalUrl ? url : `${defaults.baseURL}/${url}`;

      try {
        const response = await fetch(urlFormatted, params);
        const data = await response.json();
        setStatus(ResponseStatus.SUCCESS);
        setData(data?.results);
      } catch (error) {
        setStatus(ResponseStatus.ERROR);
        const errorMsg =
          error instanceof Error
            ? error.message
            : typeof error === 'string'
              ? error
              : defaults.error.message;
        setError(errorMsg);
        setNotification(true, errorMsg, 'error');
      }
    },
    [method, setError, setNotification, url, useExternalUrl]
  );

  useEffect(() => {
    if (skipInitialFetch || !url) return;

    fetchData();
  }, [
    url,
    body,
    method,
    useExternalUrl,
    setError,
    setNotification,
    fetchData,
    skipInitialFetch,
  ]);

  return {
    data,
    status,
    fetch: fetchData,
  };
}

export default useFetchData;
