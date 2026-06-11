import React, { useEffect, useState } from "react";
import { Chip, Select, SelectItem, Button } from "@heroui/react";
import { Checkbox } from "@heroui/react";
import { useGetFilters } from "shared/api/filters/filters.query";
import { useSearchParams } from "react-router-dom";
import { useGetCompanies } from "shared/api/company/company.query";
import { FilterInfoModal } from "entities/Filters";
import { SidebarSkeleton } from "entities/Sidebar/SidebarSkeleton";
import { Filter } from "shared/api/filters/filters.types";

interface IconProps extends React.SVGProps<SVGSVGElement> {
  size?: number;
  color?: string;
}

export const SelectorIcon = (props: IconProps) => {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      focusable="false"
      height="1em"
      role="presentation"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      viewBox="0 0 24 24"
      width="1em"
      {...props}
    >
      <path d="M0 0h24v24H0z" fill="none" stroke="none" />
      <path d="M8 9l4 -4l4 4" />
      <path d="M16 15l-4 4l-4 -4" />
    </svg>
  );
};

const CloseIcon = (props: IconProps) => {
  return (
    <svg
      {...props}
      fill="none"
      height="32"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 24 24"
      width="32"
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
};

export const Sidebar: React.FC = () => {
  const { data: filterData, isPending: isFilterPending } = useGetFilters({
    pageNumber: "1",
    pageSize: "10000",
  });
  const { data: companyData, isPending: isCompanyPending } = useGetCompanies({
    pageNumber: "1",
    pageSize: "10000",
    order: "+name",
  });
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedFilterIds, setSelectedFilterIds] = useState<
    Record<string, number | null>
  >({}); // Для одиночных фильтров (id или null)
  const [selectedCompIds, setSelectedCompIds] = useState<number[]>([]); // Для компаний (мультивыбор)
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentFilterFeatures, setCurrentFilterFeatures] =
    useState<Filter | null>(null);

  useEffect(() => {
    const filterIdsParam = searchParams.get("featureIds");
    const compIdsParam = searchParams.get("compIds");

    // Инициализация одиночных фильтров
    if (filterIdsParam) {
      const ids = filterIdsParam
        .split(",")
        .map((id) => parseInt(id, 10))
        .filter((id) => !isNaN(id));
      const initializedFilterIds: Record<string, number | null> = {};
      filterData?.data.forEach((filter) => {
        const matchingId = ids.find((id) =>
          filter.features.some((f) => f.id === id && f.isFilterItem)
        );
        initializedFilterIds[filter.enName] = matchingId || null; // Сохраняем только один ID для каждого фильтра
      });
      setSelectedFilterIds(initializedFilterIds);
    } else {
      setSelectedFilterIds({});
    }

    // Инициализация компаний
    if (compIdsParam) {
      const compIds = compIdsParam
        .split(",")
        .map((id) => parseInt(id, 10))
        .filter((id) => !isNaN(id));
      setSelectedCompIds(compIds);
    } else {
      setSelectedCompIds([]);
    }
  }, [searchParams, filterData]);

  const updateSearchParams = (filterIds: Record<string, number | null>) => {
    const params = new URLSearchParams(searchParams);
    const selectedIds = Object.values(filterIds).filter(
      (id): id is number => id !== null
    );
    if (selectedIds.length > 0) {
      params.set("featureIds", selectedIds.join(","));
    } else {
      params.delete("featureIds");
    }
    setSearchParams(params);
  };

  const updateCompanyParams = (ids: number[]) => {
    const params = new URLSearchParams(searchParams);
    if (ids.length > 0) {
      params.set("compIds", ids.join(","));
    } else {
      params.delete("compIds");
    }
    setSearchParams(params);
  };

  const handleSelectChange = (filterEnName: string, featureId: number) => {
    setSelectedFilterIds((prevIds) => {
      const newIds = { ...prevIds, [filterEnName]: featureId };
      updateSearchParams(newIds);
      return newIds;
    });
  };

  const handleUnSelect = (filterEnName: string) => {
    setSelectedFilterIds((prevIds) => {
      const newIds = { ...prevIds, [filterEnName]: null };
      updateSearchParams(newIds);
      return newIds;
    });
  };

  const handleCheckboxChange = (
    filterEnName: string,
    featureId: number,
    checked: boolean
  ) => {
    setSelectedFilterIds((prevIds) => {
      const newIds = { ...prevIds, [filterEnName]: checked ? featureId : null };
      updateSearchParams(newIds);
      return newIds;
    });
  };

  const handleCompanyMultiSelectChange = (companyIds: number[]) => {
    setSelectedCompIds((prevIds) => {
      const newIds = [
        ...prevIds.filter((id) => !companyData?.data.some((c) => c.id === id)),
        ...companyIds,
      ];
      updateCompanyParams(newIds);
      return newIds;
    });
  };

  const handleDeleteCompany = (deletedKey: string) => {
    setSelectedCompIds((prev) => {
      const updatedFilters = prev.filter((key) => key !== +deletedKey);
      updateCompanyParams(updatedFilters);
      return updatedFilters;
    });
  };

  const handleClearCompanies = () => {
    setSelectedCompIds([]);
    updateCompanyParams([]);
  };

  const clearFilters = () => {
    setSelectedFilterIds({});
    setSelectedCompIds([]);
    setSearchParams({});
  };

  const handleInfoClick = (filter: Filter) => {
    setCurrentFilterFeatures(filter);
    setIsModalOpen(true);
  };

  if (isFilterPending || isCompanyPending) {
    return <SidebarSkeleton />;
  }

  return (
    <aside className="w-[400px] border-2 h-full max-h-[calc(100vh-40px)] no-scrollbar overflow-y-auto rounded-lg border-divider text-black dark:text-white flex flex-col p-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl mb-4">Фильтры</h2>
        <Button
          color="danger"
          variant="flat"
          onPress={clearFilters}
          size="sm"
          aria-label="Очистить все фильтры"
        >
          Очистить фильтры
        </Button>
      </div>
      <div className="mb-6 flex gap-1">
        <Select
          id="company-select"
          classNames={{
            trigger: "min-h-12 py-2",
          }}
          variant="faded"
          isMultiline={true}
          items={companyData?.data || []}
          label="Компания"
          labelPlacement="outside"
          placeholder="Выберите компанию(и)"
          selectorIcon={
            selectedCompIds.some((id) =>
              companyData?.data?.some((f) => f.id === id)
            ) ? (
              <CloseIcon onClick={() => handleClearCompanies()} />
            ) : (
              <SelectorIcon />
            )
          }
          renderValue={(items) => {
            return (
              <div className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <Chip
                    variant="bordered"
                    onClose={() => handleDeleteCompany(item.key?.toString()!)}
                    key={item.key}
                  >
                    {companyData?.data.find((c) => c.id.toString() === item.key)
                      ?.name || ""}
                  </Chip>
                ))}
              </div>
            );
          }}
          selectionMode="multiple"
          selectedKeys={selectedCompIds.map((id) => id.toString()) || []}
          onSelectionChange={(keys) => {
            const values = Array.from(keys)
              .map((key) => parseInt(key.toString(), 10))
              .filter((id) => !isNaN(id));
            handleCompanyMultiSelectChange(values);
          }}
          aria-label="Выбор компании(й)"
        >
          {(company) => (
            <SelectItem key={company.id} textValue={company.name}>
              <div className="flex gap-2 items-center">
                <div className="flex flex-col">
                  <span className="text-small">{company.name}</span>
                </div>
              </div>
            </SelectItem>
          )}
        </Select>
      </div>

      {filterData?.data.map((filter) => {
        if (!filter.isFilter) return null;

        const filterId = `filter-${filter.id}`;

        return (
          <div key={filter.id} className="mb-6">
            {filter.features.length === 1 ? (
              filter.features[0].isFilterItem && (
                <div className="flex gap-2">
                  <Checkbox
                    id={filterId}
                    isSelected={!!selectedFilterIds[filter.enName]}
                    onChange={(e) =>
                      handleCheckboxChange(
                        filter.enName,
                        filter.features[0].id,
                        e.target.checked
                      )
                    }
                    aria-label={filter.name}
                  >
                    {filter.features[0].name}
                  </Checkbox>
                  {!!filter.features.filter((feat) => feat.additionalInfo)
                    .length && (
                    <Button
                      size="sm"
                      className="p-0 w-5 h-5"
                      isIconOnly
                      color="primary"
                      variant="light"
                      onPress={(evt) => {
                        handleInfoClick(filter);
                        evt.continuePropagation();
                      }}
                      aria-label={`Информация о фильтре ${filter.name}`}
                    >
                      ?
                    </Button>
                  )}
                </div>
              )
            ) : (
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <label htmlFor={filterId}>{filter.name}</label>
                  {!!filter.features.filter((feat) => feat.additionalInfo)
                    .length && (
                    <Button
                      size="sm"
                      className="p-0 w-5 h-5"
                      isIconOnly
                      color="primary"
                      variant="light"
                      onPress={() => handleInfoClick(filter)}
                      aria-label={`Информация о фильтре ${filter.name}`}
                    >
                      ?
                    </Button>
                  )}
                </div>
                <div className="w-full flex gap-1 items-center">
                  <Select
                    variant="faded"
                    id={filterId}
                    placeholder={`Выберите ${filter.name.toLowerCase()}`}
                    selectionMode="single"
                    // @ts-ignore
                    selectedKeys={
                      selectedFilterIds[filter.enName]
                        ? [selectedFilterIds?.[filter?.enName]?.toString()]
                        : []
                    }
                    onChange={(value) => {
                      const featureId = parseInt(value.target.value, 10);
                      if (!isNaN(featureId)) {
                        handleSelectChange(filter.enName, featureId);
                      }
                    }}
                    selectorIcon={
                      selectedFilterIds[filter.enName] ? (
                        <CloseIcon
                          onClick={(e) => {
                            e.stopPropagation();
                            handleUnSelect(filter.enName);
                          }}
                        />
                      ) : (
                        <SelectorIcon />
                      )
                    }
                    aria-label={filter.name}
                  >
                    {filter.features
                      .filter((feature) => feature.isFilterItem)
                      .map((feature) => (
                        <SelectItem key={feature.id}>{feature.name}</SelectItem>
                      ))}
                  </Select>
                </div>
              </div>
            )}
          </div>
        );
      })}
      <FilterInfoModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        filter={currentFilterFeatures}
      />
    </aside>
  );
};
