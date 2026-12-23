import { TAX_CALC_METHODS, taxCalcMethodKey } from '@/app/core/constants/enums/mdm.enums';
import { SelectBoxDto } from '@/app/core/models/common.models';
import { TaxRate, TaxRateSaveRequest } from '@/app/core/models/mdm/tax-rate.models';
import { ApiService } from '@/app/core/services/api.service';
import { I18nMessageService } from '@/app/core/services/i18n-message.service';
import {
  ChangeDetectorRef,
  Component,
  DestroyRef,
  EventEmitter,
  inject,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { NzMessageService } from 'ng-zorro-antd/message';

/**
 * Sheet (nz-drawer, bên phải) thêm mới / chỉnh sửa biểu thuế suất.
 * - [taxRate] = null -> thêm mới; có giá trị -> chỉnh sửa.
 * - [(visible)] mở / đóng sheet; (saved) phát ra khi lưu thành công để màn hình cha nạp lại danh sách.
 * - Cách tính PERCENT bắt buộc nhập thuế suất 0–100; các cách tính khác tự động xóa và khóa ô thuế suất.
 */
@Component({
  standalone: false,
  selector: 'app-add-or-update-tax-rate',
  templateUrl: './add-or-update-tax-rate.component.html',
  styleUrls: ['./add-or-update-tax-rate.component.scss'],
})
export class AddOrUpdateTaxRateComponent implements OnInit, OnChanges {
  @Input() visible = false;
  @Output() visibleChange = new EventEmitter<boolean>();

  /** Bản ghi cần sửa; null = thêm mới. */
  @Input() taxRate: TaxRate | null = null;
  /** Gợi ý loại thuế mặc định khi thêm mới (nếu màn cha đang lọc theo loại thuế). */
  @Input() defaultTaxTypeCode: string | null = null;
  /** Gợi ý thứ tự hiển thị khi thêm mới. */
  @Input() nextSortOrder = 0;

  @Output() saved = new EventEmitter<TaxRate>();

  private readonly fb = inject(FormBuilder);
  private readonly apiService = inject(ApiService);
  private readonly message = inject(NzMessageService);
  private readonly i18n = inject(I18nMessageService);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly destroyRef = inject(DestroyRef);
  private readonly urls = this.apiService.MDM.TAX_RATES;

  readonly calcMethods = TAX_CALC_METHODS;
  readonly calcMethodKey = taxCalcMethodKey;

  saving = false;
  taxTypes: SelectBoxDto[] = [];

  readonly form: FormGroup = this.fb.group(
    {
      taxTypeCode: [null, [Validators.required]],
      code: ['', [Validators.required, Validators.pattern(/^[A-Za-z0-9_.-]{1,30}$/)]],
      name: ['', [Validators.required, Validators.maxLength(150)]],
      calcMethod: ['PERCENT', [Validators.required]],
      rate: [null, [Validators.required, Validators.min(0), Validators.max(100)]],
      einvoiceCode: ['', [Validators.maxLength(20)]],
      effectiveFrom: [null, [Validators.required]],
      effectiveTo: [null],
      legalReference: ['', [Validators.maxLength(255)]],
      isDefault: [false],
      sortOrder: [0, [Validators.min(0)]],
      isActive: [true],
    },
    { validators: [AddOrUpdateTaxRateComponent.dateRangeValidator] },
  );

  get isEdit(): boolean {
    return !!this.taxRate;
  }

  get isPercent(): boolean {
    return this.form.get('calcMethod')?.value === 'PERCENT';
  }

  /** Khóa ngày kết thúc nhỏ hơn ngày bắt đầu hiệu lực trên date-picker. */
  readonly disableEndDate = (current: Date): boolean => {
    const from: Date | null = this.form.get('effectiveFrom')?.value;
    if (!from || !current) return false;
    const start = new Date(from.getFullYear(), from.getMonth(), from.getDate());
    const target = new Date(current.getFullYear(), current.getMonth(), current.getDate());
    return target < start;
  };

  ngOnInit(): void {
    this.form
      .get('calcMethod')!
      .valueChanges.pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((method: string) => this.syncRateControl(method));
  }

  ngOnChanges(changes: SimpleChanges): void {
    // Mỗi lần mở sheet: đổ dữ liệu vào form + nạp danh sách loại thuế
    if (changes['visible'] && this.visible) {
      this.resetForm();
      this.loadTaxTypes();
    }
  }

  close(): void {
    if (this.saving) return;
    this.visible = false;
    this.visibleChange.emit(false);
  }

  submit(): void {
    if (this.form.invalid) {
      Object.values(this.form.controls).forEach((c) => {
        c.markAsDirty();
        c.updateValueAndValidity({ onlySelf: true });
      });
      return;
    }

    const v = this.form.getRawValue();
    const isPercent = v.calcMethod === 'PERCENT';
    const body: TaxRateSaveRequest = {
      id: this.taxRate?.id ?? null,
      taxTypeCode: (v.taxTypeCode || '').trim().toUpperCase(),
      code: (v.code || '').trim().toUpperCase(),
      name: (v.name || '').trim(),
      calcMethod: v.calcMethod,
      rate: isPercent && v.rate !== null && v.rate !== undefined ? Number(v.rate) : null,
      einvoiceCode: (v.einvoiceCode || '').trim() || null,
      effectiveFrom: this.toIsoDate(v.effectiveFrom)!,
      effectiveTo: this.toIsoDate(v.effectiveTo),
      legalReference: (v.legalReference || '').trim() || null,
      isDefault: !!v.isDefault,
      sortOrder: Number(v.sortOrder) || 0,
      isActive: !!v.isActive,
    };

    this.saving = true;
    const url = this.isEdit ? this.urls.UPDATE : this.urls.CREATE;
    this.apiService.post<TaxRate>(url, body).subscribe({
      next: (result) => {
        this.saving = false;
        this.message.success(this.isEdit ? this.i18n.updateSuccess() : this.i18n.createSuccess());
        this.close();
        this.saved.emit(result);
      },
      error: (err: any) => {
        this.saving = false;
        this.message.error(this.i18n.genericError(err.error));
        this.cdr.markForCheck();
      },
    });
  }

  private resetForm(): void {
    const r = this.taxRate;
    const method = r?.calcMethod ?? 'PERCENT';
    this.form.reset({
      taxTypeCode: r?.taxTypeCode ?? this.defaultTaxTypeCode ?? null,
      code: r?.code ?? '',
      name: r?.name ?? '',
      calcMethod: method,
      rate: method === 'PERCENT' ? (r?.rate ?? null) : null,
      einvoiceCode: r?.einvoiceCode ?? '',
      effectiveFrom: this.parseIsoDate(r?.effectiveFrom) ?? new Date(),
      effectiveTo: this.parseIsoDate(r?.effectiveTo),
      legalReference: r?.legalReference ?? '',
      isDefault: r?.isDefault ?? false,
      sortOrder: r?.sortOrder ?? this.nextSortOrder,
      isActive: r?.isActive ?? true,
    });
    this.syncRateControl(method);
  }

  /** Đồng bộ trạng thái ô `rate` theo `calcMethod` (PERCENT -> bắt buộc 0-100, khác -> khóa & xóa giá trị). */
  private syncRateControl(method: string): void {
    const rateCtrl = this.form.get('rate')!;
    if (method === 'PERCENT') {
      rateCtrl.setValidators([Validators.required, Validators.min(0), Validators.max(100)]);
      rateCtrl.enable({ emitEvent: false });
    } else {
      rateCtrl.clearValidators();
      rateCtrl.setValue(null, { emitEvent: false });
      rateCtrl.disable({ emitEvent: false });
    }
    rateCtrl.updateValueAndValidity({ emitEvent: false });
  }

  /** Loại thuế đang hoạt động cho ô chọn (nạp một lần). */
  private loadTaxTypes(): void {
    if (this.taxTypes.length) return;
    this.apiService.get<SelectBoxDto[]>(this.apiService.MDM.TAX_TYPES.SELECT_BOX).subscribe({
      next: (list) => {
        this.taxTypes = list;
        this.cdr.markForCheck();
      },
      error: () => (this.taxTypes = []),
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

  private parseIsoDate(value?: string | null): Date | null {
    if (!value) return null;
    const [y, m, d] = value.slice(0, 10).split('-').map(Number);
    if (!y || !m || !d) return null;
    return new Date(y, m - 1, d);
  }

  private static dateRangeValidator(group: AbstractControl): ValidationErrors | null {
    const from: Date | null = group.get('effectiveFrom')?.value;
    const to: Date | null = group.get('effectiveTo')?.value;
    if (!from || !to) return null;
    const start = new Date(from.getFullYear(), from.getMonth(), from.getDate());
    const end = new Date(to.getFullYear(), to.getMonth(), to.getDate());
    if (end < start) {
      group.get('effectiveTo')?.setErrors({ dateRange: true });
      return { dateRange: true };
    }
    const toCtrl = group.get('effectiveTo');
    if (toCtrl?.hasError('dateRange')) {
      const { dateRange, ...rest } = toCtrl.errors!;
      toCtrl.setErrors(Object.keys(rest).length ? rest : null);
    }
    return null;
  }
}
