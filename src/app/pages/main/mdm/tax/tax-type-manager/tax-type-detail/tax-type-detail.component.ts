import { TaxType } from '@/app/core/models/mdm/tax-type.models';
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

@Component({
  standalone: false,
  selector: 'app-tax-type-detail',
  templateUrl: './tax-type-detail.component.html',
  styleUrls: ['./tax-type-detail.component.scss'],
})
export class TaxTypeDetailComponent implements OnChanges {
  @Input() visible = false;
  @Output() visibleChange = new EventEmitter<boolean>();

  @Input() taxTypeId: string | null = null;
  @Input() canEdit = false;

  @Output() edit = new EventEmitter<TaxType>();

  private readonly apiService = inject(ApiService);
  private readonly message = inject(NzMessageService);
  private readonly i18n = inject(I18nMessageService);
  private readonly cdr = inject(ChangeDetectorRef);

  loading = false;
  taxType: TaxType | null = null;

  ngOnChanges(changes: SimpleChanges): void {
    if ((changes['visible'] || changes['taxTypeId']) && this.visible && this.taxTypeId) {
      this.load(this.taxTypeId);
    }
  }

  close(): void {
    this.visible = false;
    this.visibleChange.emit(false);
  }

  onEdit(): void {
    if (!this.taxType) return;
    const taxType = this.taxType;
    this.close();
    this.edit.emit(taxType);
  }

  private load(id: string): void {
    this.loading = true;
    this.taxType = null;
    this.apiService.get<TaxType>(this.apiService.MDM.TAX_TYPES.DETAIL(id)).subscribe({
      next: (res) => {
        this.taxType = res;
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
