import { CompanyData } from "../company/company.types";
import { FilterParams } from "../filters/filters.types";

export interface Image {
  id: number;
  createdAt: string;
  fileName: string;
  externalLink: string;
  externalId: string;
  additionalInfo: string;
  type: number;
  implantId: number;
}

export interface FeatureDetail {
  id: number;
  createdAt: string;
  name: string;
  enName: string;
  image: string;
  additionalInfo: string;
  isFilterItem: boolean;
  groupId: number;
}

export interface ImplantFeature {
  id: number;
  createdAt: string;
  implantId: number;
  featureId: number;
  feature: FeatureDetail;
}

export interface Implant {
  id: number;
  createdAt: string;
  name: string;
  slug: string;
  size: string;
  referenceNumber: string;
  abutment: string;
  drive: string;
  catalog: string;
  material: string;
  platformColor: string;
  height: string;
  partsLink: string;
  hidePartsLink: string;
  externalId: string;
  dataSourceId: number;
  dataSource: string;
  companyId: number;
  company: CompanyData;
  images: Image[];
  features: ImplantFeature[];
}

export interface FilterImplants extends FilterParams {
  ids?: string[];
  search?: string;
  companyIds?: string[];
  featureIds?: string[];
}
