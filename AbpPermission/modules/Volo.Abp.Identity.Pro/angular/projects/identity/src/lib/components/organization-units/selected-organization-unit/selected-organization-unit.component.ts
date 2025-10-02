import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { OrganizationUnitsStateService } from '../../../services/organization-units-state.service';

@Component({
  selector: 'abp-selected-organization-unit',
  templateUrl: './selected-organization-unit.component.html',
  imports: [AsyncPipe],
})
export class SelectedOrganizationUnitComponent {
  public organizationUnitsStateService = inject(OrganizationUnitsStateService);
}
