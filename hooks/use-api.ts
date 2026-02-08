import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { handleApiError } from "@/lib/api";

interface UseApiOptions {
  onSuccess?: (data: unknown) => void;
  onError?: (error: string) => void;
}

/**
 * Custom hook for API queries
 */
export function useApiQuery<T>(
  key: string[],
  url: string,
  options?: UseApiOptions
) {
  return useQuery<T>({
    queryKey: key,
    queryFn: async () => {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`API error: ${response.statusText}`);
      }
      const data: { data?: T } = await response.json();
      return data.data as T;
    },
    onSuccess: options?.onSuccess,
    onError: (error) => {
      const errorMessage = handleApiError(error);
      options?.onError?.(errorMessage);
    },
  });
}

/**
 * Custom hook for API mutations
 */
export function useApiMutation<TData, TVariables>(
  url: string,
  options?: UseApiOptions
) {
  const queryClient = useQueryClient();

  return useMutation<TData, Error, TVariables>({
    mutationFn: async (variables) => {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(variables),
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.statusText}`);
      }

      const data: { data?: TData } = await response.json();
      return data.data as TData;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries();
      options?.onSuccess?.(data);
    },
    onError: (error) => {
      const errorMessage = handleApiError(error);
      options?.onError?.(errorMessage);
    },
  });
}
