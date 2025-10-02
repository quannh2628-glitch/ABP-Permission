import { Component, inject } from '@angular/core';
import {
  NgbDropdown,
  NgbDropdownToggle,
  NgbDropdownMenu,
  NgbDropdownButtonItem,
  NgbDropdownItem,
} from '@ng-bootstrap/ng-bootstrap';
import { LocalizationPipe } from '@abp/ng.core';
import { ActionData, EXTENSIONS_ACTION_DATA } from '@abp/ng.components/extensible';
import { UsersComponent } from '../users/users.component';

@Component({
  selector: 'abp-export-data-dropdown',
  templateUrl: './export-data-dropdown.component.html',
  imports: [
    NgbDropdown,
    NgbDropdownToggle,
    NgbDropdownMenu,
    NgbDropdownButtonItem,
    NgbDropdownItem,
    LocalizationPipe,
  ],
})
export class ExportDataDropdownComponent {
  public data = inject<ActionData>(EXTENSIONS_ACTION_DATA);
  component: UsersComponent;

  constructor() {
    this.component = this.data.getInjected(UsersComponent);
  }

  exportExcel() {
    this.component.exportExcel();
  }

  exportCSV() {
    this.component.exportCSV();
  }
}
