import { useState, useEffect } from 'react';
import axios, { AxiosRequestConfig } from 'axios';

type ApiState<T> = {
  data: T | null;
  loading: boolean;
  error: string | null;
};

export const useApi = <T>(url: string, config?: AxiosRequestConfig) => {
  const [apiState, setApiState] = useState<ApiState<T>>({
    data: null,
    loading: false,
    error: null,
  });

  useEffect(() => {
    const fetchData = async () => {
      setApiState({ ...apiState, loading: true });
      try {
        const response = await axios.get<T>(url, config);
        setApiState({ data: response.data, loading: false, error: null });
      } catch (error) {
        setApiState({ ...apiState, loading: false, error: error.message });
      }
    };
    fetchData();
  }, [url, config]);

  return { ...apiState };
};