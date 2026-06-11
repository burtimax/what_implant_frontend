/* eslint-disable @typescript-eslint/no-explicit-any */
import type { AxiosRequestConfig as OriginalConfig } from "axios";

declare global {
  export type AxiosRequestConfig<
    Params = undefined,
    QueryParams extends Record<string, any> = Record<string, any>,
  > = Params extends undefined | void
    ? Omit<OriginalConfig, "params"> & { params?: QueryParams }
    : {
        params: Params;
        config?: Omit<OriginalConfig, "params"> & { params?: QueryParams };
      };
}
