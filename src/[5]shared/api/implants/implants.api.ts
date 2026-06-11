import { PaginationWrapper } from "shared/types/global";
import { FilterImplants, Implant } from "./implants.types";
import { apiInstance } from "../apiInstance";

export const implantsApi = {
  queryKey: "implantsApiQueryKey",
  get: (config: AxiosRequestConfig<FilterImplants>) =>
    apiInstance.get<PaginationWrapper<Implant>>("/implant/search", config),
};
