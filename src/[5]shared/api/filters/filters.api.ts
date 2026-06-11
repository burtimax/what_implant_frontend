import { PaginationWrapper } from "shared/types/global";
import { apiInstance } from "../apiInstance";
import { Filter, FilterParams } from "./filters.types";

export const filtersApi = {
  queryKey: "filtersApiQueryKey",
  get: (config: AxiosRequestConfig<FilterParams>) =>
    apiInstance.get<PaginationWrapper<Filter>>("/feature/get", config),
};
