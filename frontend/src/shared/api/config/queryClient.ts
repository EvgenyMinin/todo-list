import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60,         // 1 минута — данные считаются свежими
      gcTime: 1000 * 60 * 5,        // 5 минут — кэш живёт после unmount
      retry: 1,                     // 1 повтор при ошибке
      refetchOnWindowFocus: false,  // не дёргать API при возврате на вкладку
    },
    mutations: {
      retry: 0,
    },
  },
});