import { useQuery } from '@tanstack/react-query';
import { getUser } from '../api/getUser';

export const useUser = () => {
  return useQuery({
    queryKey: ['user'],
    queryFn: getUser,
    retry: false,
    staleTime: 1000 * 60 * 5,
  });
};
