import { SelectBoxDto } from '@/app/core/models/common.models';
import { TaxType, TaxTypeSaveRequest } from '@/app/core/models/mdm/tax-type.models';
import { ApiService } from '@/app/core/services/api.service';
import { I18nMessageService } from '@/app/core/services/i18n-message.service';
import {
  ChangeDetectorRef,
  Component,
  EventEmitter,
  inject,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
} from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NzMessageService } from 'ng-zorro-antd/message';

@Component({
  standalone: false,
  selector: 'app-add-or-update-tax-type',
  templateUrl: './add-or-update-tax-type.component.html',
  styleUrls: ['./add-or-update-tax-type.component.scss'],
})
export class AddOrUpdateTaxTypeComponent implements OnChanges {
  @Input() visible = false;
  @Output() visibleChange = new EventEmitter<boolean>();

  /** Bản ghi cần sửa; null = thêm mới. */
  @Input() taxType: TaxType | null = null;
  /** Gợi ý thứ tự hiển thị khi thêm mới. */
  @Input() nextSortOrder = 0;

  @Output() saved = new EventEmitter<TaxType>();

  private readonly fb = inject(FormBuilder);
  private readonly apiService = inject(ApiService);
  private readonly message = inject(NzMessageService);
  private readonly i18n = inject(I18nMessageService);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly urls = this.apiService.MDM.TAX_TYPES;

  saving = false;
  currencies: SelectBoxDto[] = [];

  readonly form: FormGroup = this.fb.group({
    code: ['', [Validators.required, Validators.pattern(/^[A-Za-z]{2}$/)]],
    name: ['', [Validators.required, Validators.maxLength(150)]],
    description: ['', [Validators.required, Validators.maxLength(500)]],
    isActive: [true],
  });

  get isEdit(): boolean {
    return !!this.taxType;
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['visible'] && this.visible) {
      this.resetForm();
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
    const body: TaxTypeSaveRequest = {
      id: this.taxType?.id ?? null,
      code: (v.code || '').trim().toUpperCase(),
      name: (v.name || '').trim(),
      description: (v.description || '').trim(),
      isActive: !!v.isActive,
    };

    this.saving = true;
    const url = this.isEdit ? this.urls.UPDATE : this.urls.CREATE;
    this.apiService.post<TaxType>(url, body).subscribe({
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
    const c = this.taxType;
    this.form.reset({
      code: c?.code ?? '',
      name: c?.name ?? '',
      description: c?.description ?? '',
      isActive: c?.isActive ?? true,
    });
    // Mã alpha-2 được bảng khác tham chiếu -> không cho sửa
    const code = this.form.get('code')!;
    if (this.isEdit) {
      code.disable();
    } else {
      code.enable();
    }
  }
}
