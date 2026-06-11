import { ImplantCard } from "features/Implants";
import { Implant } from "shared/api/implants/implants.types";
import { ImplantsSkeleton } from "entities/Implants/ImplantsSkeleton";

interface ImplantListProps {
  data: Implant[];
  isLoading: boolean;
}

export const ImplantsList = ({ data, isLoading }: ImplantListProps) => {
  return (
    <div className="w-full flex flex-wrap gap-6 pb-40 relative justify-center">
      {isLoading
        ? Array.from({ length: 10 }).map((_, index) => (
            <ImplantsSkeleton key={index} />
          ))
        : data.map((implant) => (
            <ImplantCard key={implant.id} implant={implant} />
          ))}
    </div>
  );
};
