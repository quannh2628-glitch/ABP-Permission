import { Component } from '@angular/core';
import { NgbModalOptions } from '@ng-bootstrap/ng-bootstrap';
import { ListService, LocalizationPipe } from '@abp/ng.core';
import { ExtensibleTableComponent, EXTENSIONS_IDENTIFIER } from '@abp/ng.components/extensible';
import { ButtonComponent, ModalCloseDirective, ModalComponent } from '@abp/ng.theme.shared';
import { IdentityUserDto } from '@volo/abp.ng.identity/proxy';
import { eIdentityComponents } from '../../../enums/components';
import {
  AbstractOrganizationUnitComponent,
  OrganizationUnitConfig,
  ORGANIZATION_UNIT_CONFIG,
} from '../abstract-organization-unit/abstract-organization-unit.component';
import { SelectedOrganizationUnitComponent } from '../selected-organization-unit/selected-organization-unit.component';
import { OrganizationMembersModalBodyComponent } from './organization-members-modal-body.component';

@Component({
  selector: 'abp-organization-members',
  templateUrl: './organization-members.component.html',
  providers: [
    ListService,
    {
      provide: EXTENSIONS_IDENTIFIER,
      useValue: eIdentityComponents.OrganizationMembers,
    },
    {
      provide: ORGANIZATION_UNIT_CONFIG,
      useValue: {
        getCurrentUnitsMethodName: 'getMembers',
        addUnitsMethodName: 'addMembers',
        addUnitsBodyPropName: 'userIds',
        deleteMethodName: 'removeMember',
        deletionLocalizationKey: 'AbpIdentity::RemoveUserFromOuWarningMessage',
      } as OrganizationUnitConfig,
    },
  ],
  imports: [
    ModalCloseDirective,
    LocalizationPipe,
    SelectedOrganizationUnitComponent,
    ExtensibleTableComponent,
    OrganizationMembersModalBodyComponent,
    ModalComponent,
    ButtonComponent,
  ],
})
export class OrganizationMembersComponent extends AbstractOrganizationUnitComponent<IdentityUserDto> {
  modalOption: NgbModalOptions = { size: 'xl' };
}
