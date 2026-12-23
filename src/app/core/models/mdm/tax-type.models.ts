import { PagedRequest } from '../common.models';

export interface TaxTypeQuery extends PagedRequest {
  code?: string;
  name?: string;
  isActive?: boolean | null;
}

export interface TaxType {
  id: string;
  code: string;
  name: string;
  description: string;
  isActive: boolean;
  createdAt: string;
  updatedAt?: string | null;
}

export interface TaxTypeSaveRequest {
  id?: string | null;
  code: string;
  name: string;
  description: string;
  isActive: boolean;
}
