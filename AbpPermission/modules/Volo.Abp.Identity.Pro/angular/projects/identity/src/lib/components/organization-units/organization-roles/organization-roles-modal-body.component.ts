import { Component, inject, Input, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ABP, ListService, PagedResultDto } from '@abp/ng.core';
import { ExtensibleTableComponent } from '@abp/ng.components/extensible';
import {
  GetIdentityRoleListInput,
  IdentityRoleDto,
  IdentityRoleService,
} from '@volo/abp.ng.identity/proxy';

@Component({
  selector: 'abp-organization-roles-modal-body',
  template: `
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
  imports: [ExtensibleTableComponent, FormsModule],
})
export class OrganizationRolesModalBodyComponent implements OnInit {
  public readonly list = inject(ListService<GetIdentityRoleListInput>);
  private roleService = inject(IdentityRoleService);

  @Input() checkedUnits: ABP.Dictionary<boolean>;
  @Input() isCheckboxDisabled: (id: string) => boolean;

  allUnits = { items: [] } as PagedResultDto<IdentityRoleDto>;

  ngOnInit() {
    this.hookToQuery();
  }

  private hookToQuery() {
    this.list
      .hookToQuery(query => this.roleService.getList(query))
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
