import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";
import { implantsApi } from "shared/api/implants/implants.api";
import { PaginationBlock } from "shared/ui/PaginationBlock/PaginationBlock";
import { ImplantsList } from "widgets/ImplantList";

const HomePage = () => {
  const [searchParams] = useSearchParams();

  const pageNumber = searchParams.get("pageNumber") || "";
  const pageSize = searchParams.get("pageSize") || "";
  const featureIds = searchParams.get("featureIds")?.split(",") || [];
  const companyIds = searchParams.get("compIds")?.split(",") || [];
  const search = searchParams.get("search") || "";

  const { data, isLoading } = useQuery({
    queryKey: [
      implantsApi.queryKey,
      pageNumber,
      pageSize,
      search,
      featureIds.join(","),
      companyIds.join(","),
    ],
    queryFn: async () => {
      const response = await implantsApi.get({
        params: {
          featureIds,
          pageNumber,
          pageSize,
          search,
          companyIds,
        },
      });

      return response.data;
    },
    enabled: !!pageNumber && !!pageSize,
  });
  return (
    <div className="w-full flex items-center flex-col max-h-screen overflow-y-auto overflow-x-hidden">
      <PaginationBlock
        isLoading={isLoading}
        totalPages={data?.totalPages || 1}
      />
      <div className="mt-10 w-full">
        <ImplantsList data={data?.data || []} isLoading={isLoading} />
      </div>
    </div>
  );
};

export default HomePage;
