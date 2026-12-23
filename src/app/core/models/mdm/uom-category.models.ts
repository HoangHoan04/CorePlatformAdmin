import { PagedRequest } from '../common.models';

export interface UomCategoryQuery extends PagedRequest {
  /** Mã / tên nhóm (chứa chuỗi). */
  code?: string;
}

export interface UomCategorySelectBoxQuery {
  search?: string;
}

export interface UomCategory {
  id: string;
  code: string;
  name: string;
  /** Số đơn vị tính đang thuộc nhóm (không xóa được nhóm khi còn đơn vị tính). */
  uomCount: number;
  createdAt: string;
  updatedAt?: string | null;
}

export interface UomCategorySaveRequest {
  id?: string | null;
  code: string;
  name: string;
}
