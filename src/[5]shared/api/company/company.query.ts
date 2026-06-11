import { useQuery } from "@tanstack/react-query";
import { FilterParams } from "../filters/filters.types";
import { companyApi } from "./company.api";

export const useGetCompanies = (params: FilterParams) => {
  return useQuery({
    queryKey: [companyApi.queryKey],
    queryFn: async () => {
      const response = await companyApi.get({
        params,
      });

      return response.data;
    },
  });
};
