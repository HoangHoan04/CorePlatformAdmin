import { PERMISSION_CODES } from '@/app/core/constants/common/permission-codes';
import { enumData } from '@/app/core/constants/enums/enumData';
import { TAX_CALC_METHODS, taxCalcMethodKey } from '@/app/core/constants/enums/mdm.enums';
import { PagedResult, SelectBoxDto } from '@/app/core/models/common.models';
import { TaxRate, TaxRateQuery } from '@/app/core/models/mdm/tax-rate.models';
import { ApiService } from '@/app/core/services/api.service';
import { I18nMessageService } from '@/app/core/services/i18n-message.service';
import { PermissionService } from '@/app/core/services/permission.service';
import {
  CommonFilterActions,
  FilterAction,
  FilterConfig,
  FilterField,
} from '@/app/shared/components/filter-custom/filter-custom.types';
import {
  CommonActions,
  PaginationConfig,
  RowAction,
  TableAction,
  TableColumn,
  ToolbarConfig,
} from '@/app/shared/components/table-custom/table-custom.types';
import { ActionConfirmService } from '@/app/shared/services/action-confirm.service';
import {
  ChangeDetectorRef,
  Component,
  inject,
  OnInit,
  TemplateRef,
  ViewChild,
} from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { NzMessageService } from 'ng-zorro-antd/message';

/**
 * Màn hình danh mục biểu thuế suất (API: api/mdm/tax-rates).
 * - Hiển thị cả thuế suất dùng chung (isShared) và thuế suất riêng của tenant;
 *   chỉ cho phép sửa / đổi trạng thái bản ghi thuộc tenant (hoặc khi có quyền quản trị phù hợp).
 * - Hỗ trợ lọc theo loại thuế, mã/tên, cách tính, ngày còn hiệu lực (effectiveOn) và trạng thái.
 */
@Component({
  standalone: false,
  selector: 'app-tax-rate-manager',
  templateUrl: './tax-rate-manager.component.html',
  styleUrls: ['./tax-rate-manager.component.scss'],
})
export class TaxRateManagerComponent implements OnInit {
  private readonly ENTITY_KEY = 'mdm.taxRate.entityName';

  private readonly apiService = inject(ApiService);
  private readonly message = inject(NzMessageService);
  private readonly i18n = inject(I18nMessageService);
  private readonly translate = inject(TranslateService);
  private readonly actionConfirm = inject(ActionConfirmService);
  private readonly cdr = inject(ChangeDetectorRef);
  readonly permissionSvc = inject(PermissionService);

  private readonly urls = this.apiService.MDM.TAX_RATES;

  @ViewChild('codeTpl', { static: true }) codeTpl!: TemplateRef<any>;
  @ViewChild('rateTpl', { static: true }) rateTpl!: TemplateRef<any>;

  // ── Danh sách ───────────────────────────────────────────────────────
  data: TaxRate[] = [];
  loading = false;
  columns: TableColumn[] = [];

  pagination: PaginationConfig = {
    current: enumData.PAGE.PAGE_INDEX,
    pageSize: enumData.PAGE.PAGE_SIZE,
    total: enumData.PAGE.TOTAL,
    showTotal: true,
  };
  sortField = '';
  sortOrder: 'asc' | 'desc' = 'asc';

  // ── Sheet xem chi tiết / thêm / sửa ─────────────────────────────────
  detailVisible = false;
  detailId: string | null = null;
  detailCanEdit = false;

  formVisible = false;
  editing: TaxRate | null = null;

  // ── Bộ lọc ──────────────────────────────────────────────────────────
  filters: Record<string, any> = this.emptyFilters();

  filterConfig: FilterConfig = {
    show: true,
    collapsible: true,
    defaultOpen: true,
    title: 'common.filter.title',
    actionsAlign: 'center',
  };

  filterFields: FilterField[] = [
    {
      key: 'taxTypeCode',
      label: 'mdm.taxRate.taxType',
      type: 'select',
      placeholder: 'mdm.taxRate.chooseTaxType',
      col: 8,
      allowClear: true,
      options: [],
    },
    {
      key: 'code',
      label: 'mdm.taxRate.code',
      type: 'input',
      placeholder: 'mdm.taxRate.searchCodeOrName',
      col: 8,
      allowClear: true,
    },
    {
      key: 'calcMethod',
      label: 'mdm.taxRate.calcMethod',
      type: 'select',
      placeholder: 'mdm.taxRate.chooseCalcMethod',
      col: 8,
      allowClear: true,
      options: TAX_CALC_METHODS.map((m) => ({
        label: taxCalcMethodKey(m),
        value: m,
      })),
    },
    {
      key: 'effectiveOn',
      label: 'mdm.taxRate.effectiveOn',
      type: 'date',
      placeholder: 'mdm.taxRate.chooseEffectiveOn',
      col: 8,
      allowClear: true,
    },
    {
      key: 'isActive',
      label: 'common.status',
      type: 'select',
      placeholder: 'common.filter.chooseStatus',
      col: 8,
      allowClear: true,
      options: Object.values(enumData.STATUS_FILTER_IS_ACTIVE)
        .filter((s) => s.value !== null)
        .map((s) => ({ label: s.labelKey, value: s.value })),
    },
  ];

  filterActions: FilterAction[] = [
    CommonFilterActions.search(() => this.onFilterSearch(), this.loading),
    CommonFilterActions.clear(() => this.onFilterClear()),
  ];

  // ── Thanh công cụ: thêm mới, nhập Excel, xuất Excel ─────────────────
  toolbar: ToolbarConfig = { show: true };

  toolbarActions: TableAction[] = [
    {
      ...CommonActions.create(() => this.openCreate()),
      visible: () => this.permissionSvc.has(PERMISSION_CODES.MDM_TAX_RATE_CREATE),
    },
    {
      ...CommonActions.uploadExcel({
        templateUrl: this.urls.EXCEL_TEMPLATE,
        importUrl: this.urls.EXCEL_IMPORT,
        entityName: this.ENTITY_KEY,
        onSuccess: () => this.loadData(),
      }),
      visible: () => this.permissionSvc.has(PERMISSION_CODES.MDM_TAX_RATE_IMPORT),
    },
    {
      ...CommonActions.exportExcel({
        exportUrl: this.urls.EXCEL_EXPORT,
        getPayload: () => this.buildQuery(),
      }),
      visible: () => this.permissionSvc.has(PERMISSION_CODES.MDM_TAX_RATE_EXPORT),
    },
  ];

  // ── Nút trên từng dòng: xem, sửa, kích hoạt, ngừng hoạt động ───────
  rowActions: RowAction<TaxRate>[] = [
    {
      key: 'view',
      icon: 'eye',
      tooltip: 'table.action.viewDetail',
      severity: 'secondary',
      onClick: (row) => this.openDetail(row),
    },
    {
      key: 'edit',
      icon: 'edit',
      tooltip: 'table.action.edit',
      severity: 'info',
      visible: (row) => this.canModifyRow(row),
      onClick: (row) => this.openEdit(row),
    },
    {
      key: 'activate',
      icon: 'check-circle',
      tooltip: 'table.action.activate',
      severity: 'success',
      visible: (row) => !row.isActive && this.canModifyRow(row),
      onClick: (row) => this.setActive(row, true),
    },
    {
      key: 'deactivate',
      icon: 'stop',
      tooltip: 'table.action.deactivate',
      severity: 'danger',
      visible: (row) => row.isActive && this.canModifyRow(row),
      onClick: (row) => this.setActive(row, false),
    },
  ];

  get canUpdate(): boolean {
    return this.permissionSvc.has(PERMISSION_CODES.MDM_TAX_RATE_UPDATE);
  }

  /** Chỉ cho sửa / bật-tắt bản ghi thuộc tenant (bản ghi dùng chung chỉ đọc với tenant). */
  canModifyRow(row: TaxRate): boolean {
    return this.canUpdate && !row.isShared;
  }

  get nextSortOrder(): number {
    return this.data.reduce((max, r) => Math.max(max, r.sortOrder), 0) + 1;
  }

  ngOnInit(): void {
    this.columns = [
      {
        field: 'taxTypeCode',
        header: 'mdm.taxRate.taxType',
        type: 'text',
        sortable: true,
        width: 110,
        align: 'center',
      },
      { field: 'code', header: 'mdm.taxRate.code', sortable: true, width: 210, body: this.codeTpl },
      { field: 'name', header: 'mdm.taxRate.name', type: 'text', sortable: true, width: 220 },
      {
        field: 'calcMethod',
        header: 'mdm.taxRate.calcMethod',
        type: 'text',
        width: 150,
        render: (row: TaxRate) => this.translate.instant(taxCalcMethodKey(row.calcMethod)),
      },
      {
        field: 'rate',
        header: 'mdm.taxRate.rate',
        sortable: true,
        width: 110,
        align: 'right',
        body: this.rateTpl,
      },
      {
        field: 'einvoiceCode',
        header: 'mdm.taxRate.einvoiceCode',
        type: 'text',
        width: 120,
        align: 'center',
      },
      {
        field: 'effectiveFrom',
        header: 'mdm.taxRate.effectiveFrom',
        type: 'date',
        sortable: true,
        width: 130,
        align: 'center',
      },
      {
        field: 'effectiveTo',
        header: 'mdm.taxRate.effectiveTo',
        type: 'date',
        sortable: true,
        width: 130,
        align: 'center',
      },
      {
        field: 'isActive',
        header: 'common.status',
        type: 'boolean',
        sortable: true,
        width: 150,
        renderBoolean: (value: boolean) =>
          this.translate.instant(value ? 'common.statusActive' : 'common.statusInactive'),
        badgeSeverity: (value: boolean) => (value ? 'success' : 'danger'),
      },
    ];
    this.loadTaxTypeOptions();
    this.loadData();
  }

  // ── Nạp dữ liệu ─────────────────────────────────────────────────────

  /** Bộ lọc + phân trang hiện tại — dùng cho cả danh sách và xuất Excel. */
  buildQuery(): TaxRateQuery {
    const query: TaxRateQuery = {
      pageIndex: this.pagination.current,
      pageSize: this.pagination.pageSize,
      sortField: this.sortField || undefined,
      sortOrder: this.sortField ? this.sortOrder : undefined,
      taxTypeCode: (this.filters['taxTypeCode'] || '').trim() || undefined,
      code: (this.filters['code'] || '').trim() || undefined,
      calcMethod: this.filters['calcMethod'] || undefined,
      effectiveOn: this.toIsoDate(this.filters['effectiveOn']) || undefined,
    };
    if (this.filters['isActive'] !== null && this.filters['isActive'] !== undefined) {
      query.isActive = this.filters['isActive'];
    }
    return query;
  }

  loadData(): void {
    this.setLoading(true);
    this.apiService.post<PagedResult<TaxRate>>(this.urls.PAGINATION, this.buildQuery()).subscribe({
      next: (res) => {
        this.data = res.items;
        this.pagination.total = res.totalCount;
        this.setLoading(false);
      },
      error: (err: any) => {
        this.message.error(this.i18n.loadListFailed(this.ENTITY_KEY, err.error));
        this.setLoading(false);
      },
    });
  }

  onFiltersChange(filters: Record<string, any>): void {
    this.filters = filters;
  }

  onFilterSearch(): void {
    this.pagination.current = 1;
    this.loadData();
  }

  onFilterClear(): void {
    this.filters = this.emptyFilters();
    this.pagination.current = 1;
    this.loadData();
  }

  onPageChange(event: { page: number; pageSize: number }): void {
    this.pagination.current = event.page;
    this.pagination.pageSize = event.pageSize;
    this.loadData();
  }

  onSortChange(event: { sortField: string | null; sortOrder: 1 | -1 | 0 | null }): void {
    this.sortField = event.sortField || '';
    this.sortOrder = event.sortOrder === -1 ? 'desc' : 'asc';
    this.loadData();
  }

  // ── Xem / thêm / sửa (sheet con) ────────────────────────────────────

  openDetail(row: TaxRate): void {
    this.detailId = row.id;
    this.detailCanEdit = this.canModifyRow(row);
    this.detailVisible = true;
  }

  openCreate(): void {
    this.editing = null;
    this.formVisible = true;
  }

  openEdit(row: TaxRate): void {
    this.editing = row;
    this.formVisible = true;
  }

  onSaved(): void {
    this.loadData();
  }

  // ── Kích hoạt / ngừng hoạt động ─────────────────────────────────────

  async setActive(row: TaxRate, active: boolean): Promise<void> {
    const confirmed = active
      ? await this.actionConfirm.confirmActivate(this.ENTITY_KEY, row.name)
      : await this.actionConfirm.confirmDeactivate(this.ENTITY_KEY, row.name);
    if (!confirmed) return;

    const url = active ? this.urls.ACTIVATE : this.urls.DEACTIVATE;
    this.apiService.post<boolean>(url, { id: row.id }).subscribe({
      next: () => {
        this.message.success(
          active
            ? this.i18n.activateSuccess(this.ENTITY_KEY, row.name)
            : this.i18n.deactivateSuccess(this.ENTITY_KEY, row.name),
        );
        this.loadData();
      },
      error: (err: any) =>
        this.message.error(
          active
            ? this.i18n.activateError(this.ENTITY_KEY, err.error)
            : this.i18n.deactivateError(this.ENTITY_KEY, err.error),
        ),
    });
  }

  // ── Nội bộ ──────────────────────────────────────────────────────────

  private loadTaxTypeOptions(): void {
    this.apiService.get<SelectBoxDto[]>(this.apiService.MDM.TAX_TYPES.SELECT_BOX).subscribe({
      next: (list) => {
        const field = this.filterFields.find((f) => f.key === 'taxTypeCode');
        if (field) {
          field.options = list.map((t) => ({
            label: `${t.code} — ${t.name}`,
            value: t.code,
          }));
        }
        this.cdr.markForCheck();
      },
      error: () => {},
    });
  }

  private toIsoDate(value: Date | string | null | undefined): string | null {
    if (!value) return null;
    if (typeof value === 'string') return value.slice(0, 10);
    const y = value.getFullYear();
    const m = String(value.getMonth() + 1).padStart(2, '0');
    const d = String(value.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  private emptyFilters(): Record<string, any> {
    return {
      taxTypeCode: null,
      code: '',
      calcMethod: null,
      effectiveOn: null,
      isActive: null,
    };
  }

  private setLoading(value: boolean): void {
    this.loading = value;
    const searchAction = this.filterActions.find((a) => a.key === 'search');
    if (searchAction) searchAction.loading = value;
    this.cdr.markForCheck();
  }
}
