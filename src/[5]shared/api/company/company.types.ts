import { Implant } from "../implants/implants.types";

export interface CompanyData {
  id: number;
  createdAt: string;
  name: string;
  phone: string;
  website: string;
  email: string;
  dataSourceId: number;
  dataSource: DataSource;
  externalId: string;
}

interface DataSource {
  id: number;
  createdAt: string;
  source: string;
  sourceLink: string;
  additionalInfo: string;
  implants: Implant[];
}
