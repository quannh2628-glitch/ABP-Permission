import { Component, inject, Input, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ABP, ListService, LocalizationPipe, PagedResultDto } from '@abp/ng.core';
import { ExtensibleTableComponent } from '@abp/ng.components/extensible';
import {
  GetIdentityUsersInput,
  IdentityUserDto,
  IdentityUserService,
} from '@volo/abp.ng.identity/proxy';

@Component({
  selector: 'abp-organization-members-modal-body',
  template: `
    <div id="data-tables-table-filter" class="data-tables-filter mb-3">
      <div class="input-group">
        <input
          type="search"
          class="form-control"
          [placeholder]="'AbpUi::PagerSearch' | abpLocalization"
          [(ngModel)]="list.filter"
        />
      </div>
    </div>

    <div class="card">
      <abp-extensible-table
        actionsText=""
        [data]="allUnits.items"
        [recordsTotal]="allUnits.totalCount"
        [actionsColumnWidth]="38"
        [actionsTemplate]="customAction"
        [list]="list"
        (tableActivate)="onTableSelect($event)"
      />
    </div>

    <ng-template #customAction let-row>
      <input
        class="form-check-input"
        type="checkbox"
        [(ngModel)]="checkedUnits[row.id]"
        [disabled]="isCheckboxDisabled(row.id)"
      />
    </ng-template>
  `,
  providers: [ListService],
  imports: [FormsModule, LocalizationPipe, ExtensibleTableComponent],
})
export class OrganizationMembersModalBodyComponent implements OnInit {
  public readonly list = inject(ListService<GetIdentityUsersInput>);
  private userService = inject(IdentityUserService);

  @Input() checkedUnits: ABP.Dictionary<boolean>;
  @Input() isCheckboxDisabled: (id: string) => boolean;

  allUnits = { items: [] } as PagedResultDto<IdentityUserDto>;

  ngOnInit() {
    this.hookToQuery();
  }

  private hookToQuery() {
    this.list
      .hookToQuery(query => this.userService.getList(query))
      .subscribe(response => {
        this.allUnits = response;
      });
  }
  onTableSelect(event) {
    if (event.type == 'click' && event.value != '' && !this.isCheckboxDisabled(event.row.id)) {
      this.checkedUnits[event.row.id] = !this.checkedUnits[event.row.id];
    }
  }
}
