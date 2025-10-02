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
import { ImportUsersFromFileType } from '@volo/abp.ng.identity/proxy';
import { UsersComponent } from '../../users/users.component';
import { ExternalLoginComponent } from '../external-login.component';

@Component({
  selector: 'abp-user-dropdown-menu',
  templateUrl: './user-dropdown-menu.component.html',
  imports: [
    NgbDropdown,
    NgbDropdownToggle,
    NgbDropdownMenu,
    NgbDropdownButtonItem,
    NgbDropdownItem,
    LocalizationPipe,
    ExternalLoginComponent,
  ],
})
export class UserDropdownMenuComponent {
  public data = inject<ActionData>(EXTENSIONS_ACTION_DATA);

  component: UsersComponent;
  isExternalModalVisible = false;

  constructor() {
    this.component = this.data.getInjected(UsersComponent);
  }

  onAddExternalLogin() {
    this.isExternalModalVisible = true;
  }

  getList() {
    this.component.list.get();
  }

  uploadExcelFile() {
    this.component.openUploadFileModal(ImportUsersFromFileType.Excel);
  }

  uploadCsvFile() {
    this.component.openUploadFileModal(ImportUsersFromFileType.Csv);
  }
}
