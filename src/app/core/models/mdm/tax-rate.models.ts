import { TaxCalcMethod } from '../../constants/enums/mdm.enums';
import { PagedRequest } from '../common.models';

export interface TaxRateQuery extends PagedRequest {
  taxTypeCode?: string;
  code?: string;
  calcMethod?: TaxCalcMethod | string;
  effectiveOn?: string | null;
  isActive?: boolean | null;
}

export interface TaxRateSelectBoxQuery {
  taxTypeCode?: string;
  at?: string | null;
  search?: string;
}

export interface TaxRate {
  id: string;
  tenantId?: string | null;
  isShared: boolean;
  taxTypeCode: string;
  taxTypeName: string;
  code: string;
  name: string;
  rate?: number | null;
  calcMethod: TaxCalcMethod | string;
  einvoiceCode?: string | null;
  effectiveFrom: string;
  effectiveTo?: string | null;
  legalReference?: string | null;
  isDefault: boolean;
  sortOrder: number;
  isActive: boolean;
  createdAt: string;
  updatedAt?: string | null;
}

export interface TaxRateSaveRequest {
  id?: string | null;
  taxTypeCode: string;
  code: string;
  name: string;
  rate?: number | null;
  calcMethod: TaxCalcMethod | string;
  einvoiceCode?: string | null;
  effectiveFrom: string;
  effectiveTo?: string | null;
  legalReference?: string | null;
  isDefault: boolean;
  sortOrder: number;
  isActive: boolean;
}
