import { useQuery } from "@tanstack/react-query";

import { getUsers } from "../http/get-users";

export function useUsers() {
  const {
    data: users,
    isLoading: isLoadingUsers,
    isFetching: isFetchingUsers,
    isError: isErrorUsers,
    error: usersError,
    refetch: refetchUsers,
  } = useQuery({
    queryKey: ["users"],
    queryFn: () => getUsers(),
  });

  return {
    users,
    isLoadingUsers,
    isFetchingUsers,
    isErrorUsers,
    usersError,
    refetchUsers,
  };
}
