import { Input, Pagination, Select, SelectItem, Skeleton } from "@heroui/react";
import { ThemeSwitch } from "features/ThemeSwitch";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useDebounce } from "shared/hooks/useDebounce";

export const animals = [
  { key: "25", label: "25" },
  { key: "50", label: "50" },
  { key: "75", label: "75" },
  { key: "100", label: "100" },
];

interface PaginationBlockProps {
  totalPages: number;
  isLoading: boolean;
}

export const PaginationBlock = ({
  totalPages,
  isLoading,
}: PaginationBlockProps) => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [debouncedValue, setSearchValue, value] = useDebounce("", 500);

  const [pageSize, setPageSize] = useState<string>(
    searchParams.get("pageSize") || "25"
  );
  const [pageNumber, setPageNumber] = useState<string>(
    searchParams.get("pageNumber") || "1"
  );

  useEffect(() => {
    const currentPageSize = searchParams.get("pageSize");
    const currentPageNumber = searchParams.get("pageNumber");

    if (!currentPageSize || currentPageSize === "") {
      setPageSize("25");
      searchParams.set("pageSize", "25");
    } else {
      setPageSize(currentPageSize);
    }

    if (!currentPageNumber || currentPageNumber === "") {
      setPageNumber("1");
      searchParams.set("pageNumber", "1");
    } else {
      setPageNumber(currentPageNumber);
    }

    setSearchParams(searchParams);
  }, [searchParams, setSearchParams]);

  const onChangePageSize = (value: string) => {
    setPageSize(value);
    const newParams = new URLSearchParams(searchParams);
    newParams.set("pageSize", value);
    newParams.set("pageNumber", "1");
    setSearchParams(newParams);
  };

  const onChangePageNumber = (page: number) => {
    setPageNumber(page.toString());
    const newParams = new URLSearchParams(searchParams);
    newParams.set("pageNumber", page.toString());
    setSearchParams(newParams);
  };

  const handleClearSearch = () => {
    const newParams = new URLSearchParams(searchParams);
    newParams.delete("search");
    setSearchParams(newParams);
    setSearchValue("");
  };

  useEffect(() => {
    const newParams = new URLSearchParams(searchParams);
    newParams.set("search", value);
    newParams.set("pageNumber", "1");
    setSearchParams(newParams);
  }, [debouncedValue]);

  return (
    <nav className="w-full border-b border-2 border-divider flex rounded-lg justify-around bg-background dark:bg-black z-20 items-center p-4 shadow-lg sticky top-0 gap-10 px-20">
      <Input
        variant="bordered"
        className="w-full min-w-52"
        placeholder="Поиск по названию"
        onChange={(evt) => setSearchValue(evt.target.value)}
        onClear={handleClearSearch}
        size="md"
      />
      <div className="flex gap-4">
        <>
          {isLoading ? (
            <Skeleton className="h-10 rounded-lg w-80" />
          ) : (
            <Pagination
              isCompact
              showControls
              showShadow
              page={+pageNumber}
              total={totalPages}
              onChange={onChangePageNumber}
              color="primary"
            />
          )}
        </>
        <div className="flex gap-2 items-center w-[100px]">
          <Select
            aria-label="pagination-select"
            className="max-w-xs"
            selectionMode="single"
            selectedKeys={[pageSize]}
            variant="bordered"
            color="primary"
            size="sm"
            onChange={(e) => onChangePageSize(e.target.value)}
          >
            {animals.map((animal) => (
              <SelectItem
                key={animal.key}
                className="text-gray-800 dark:text-gray-200"
              >
                {animal.label}
              </SelectItem>
            ))}
          </Select>
        </div>
        <ThemeSwitch />
      </div>
    </nav>
  );
};
