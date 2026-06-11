import { useQuery } from "@tanstack/react-query";
import { filtersApi } from "./filters.api";
import { FilterParams } from "./filters.types";

export const useGetFilters = (params: FilterParams) => {
  return useQuery({
    queryKey: [filtersApi.queryKey],
    queryFn: async () => {
      const response = await filtersApi.get({
        params,
      });

      return response.data;
    },
  });
};
