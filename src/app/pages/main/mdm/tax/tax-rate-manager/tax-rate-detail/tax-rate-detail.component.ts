import { taxCalcMethodKey } from '@/app/core/constants/enums/mdm.enums';
import { TaxRate } from '@/app/core/models/mdm/tax-rate.models';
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
import { NzMessageService } from 'ng-zorro-antd/message';

/**
 * Sheet (nz-drawer, bên phải) xem chi tiết biểu thuế suất — chỉ đọc.
 * - [taxRateId] + [(visible)]: mở sheet thì nạp chi tiết mới nhất từ API (GET .../{id}).
 * - (edit) phát ra khi bấm "Chỉnh sửa" (chỉ hiện khi [canEdit] và bản ghi không phải dùng chung) để màn hình cha mở sheet sửa.
 */
@Component({
  standalone: false,
  selector: 'app-tax-rate-detail',
  templateUrl: './tax-rate-detail.component.html',
  styleUrls: ['./tax-rate-detail.component.scss'],
})
export class TaxRateDetailComponent implements OnChanges {
  @Input() visible = false;
  @Output() visibleChange = new EventEmitter<boolean>();

  @Input() taxRateId: string | null = null;
  @Input() canEdit = false;

  @Output() edit = new EventEmitter<TaxRate>();

  private readonly apiService = inject(ApiService);
  private readonly message = inject(NzMessageService);
  private readonly i18n = inject(I18nMessageService);
  private readonly cdr = inject(ChangeDetectorRef);

  readonly calcMethodKey = taxCalcMethodKey;

  loading = false;
  taxRate: TaxRate | null = null;

  ngOnChanges(changes: SimpleChanges): void {
    if ((changes['visible'] || changes['taxRateId']) && this.visible && this.taxRateId) {
      this.load(this.taxRateId);
    }
  }

  close(): void {
    this.visible = false;
    this.visibleChange.emit(false);
  }

  onEdit(): void {
    if (!this.taxRate) return;
    const taxRate = this.taxRate;
    this.close();
    this.edit.emit(taxRate);
  }

  private load(id: string): void {
    this.loading = true;
    this.taxRate = null;
    this.apiService.get<TaxRate>(this.apiService.MDM.TAX_RATES.DETAIL(id)).subscribe({
      next: (res) => {
        this.taxRate = res;
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: (err: any) => {
        this.loading = false;
        this.message.error(this.i18n.loadDetailFailed(err.error));
        this.cdr.markForCheck();
      },
    });
  }
}
