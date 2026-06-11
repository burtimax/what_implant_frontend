import { PaginationWrapper } from "shared/types/global";
import { apiInstance } from "../apiInstance";
import { FilterParams } from "../filters/filters.types";
import { CompanyData } from "./company.types";

export const companyApi = {
  queryKey: "companyApiQueryKey",
  get: (config: AxiosRequestConfig<FilterParams>) =>
    apiInstance.get<PaginationWrapper<CompanyData>>("/company/get", config),
};
