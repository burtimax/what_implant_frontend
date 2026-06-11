export interface Feature {
  id: number;
  createdAt: string;
  name: string;
  enName: string;
  image: string;
  additionalInfo: string;
  isFilterItem: boolean;
  groupId: number;
}

export interface Filter {
  id: number;
  createdAt: string;
  name: string;
  enName: string;
  isFilter: boolean;
  additionalInfo: string;
  features: Feature[];
}

export interface FilterParams {
  order?: string;
  pageNumber: string;
  pageSize: string;
}
