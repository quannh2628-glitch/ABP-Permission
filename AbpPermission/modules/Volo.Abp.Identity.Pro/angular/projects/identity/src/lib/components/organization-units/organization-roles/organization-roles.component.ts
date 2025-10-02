import { Component } from '@angular/core';
import { ListService, LocalizationPipe } from '@abp/ng.core';
import { ExtensibleTableComponent, EXTENSIONS_IDENTIFIER } from '@abp/ng.components/extensible';
import { ButtonComponent, ModalCloseDirective, ModalComponent } from '@abp/ng.theme.shared';
import { IdentityRoleDto } from '@volo/abp.ng.identity/proxy';
import { eIdentityComponents } from '../../../enums/components';
import {
  AbstractOrganizationUnitComponent,
  OrganizationUnitConfig,
  ORGANIZATION_UNIT_CONFIG,
} from '../abstract-organization-unit/abstract-organization-unit.component';
import { SelectedOrganizationUnitComponent } from '../selected-organization-unit/selected-organization-unit.component';
import { OrganizationRolesModalBodyComponent } from './organization-roles-modal-body.component';

@Component({
  selector: 'abp-organization-roles',
  templateUrl: './organization-roles.component.html',
  providers: [
    ListService,
    {
      provide: EXTENSIONS_IDENTIFIER,
      useValue: eIdentityComponents.OrganizationRoles,
    },
    {
      provide: ORGANIZATION_UNIT_CONFIG,
      useValue: {
        getCurrentUnitsMethodName: 'getRoles',
        addUnitsMethodName: 'addRoles',
        addUnitsBodyPropName: 'roleIds',
        deleteMethodName: 'removeRole',
        deletionLocalizationKey: 'AbpIdentity::RemoveRoleFromOuWarningMessage',
      } as OrganizationUnitConfig,
    },
  ],
  imports: [
    ModalCloseDirective,
    LocalizationPipe,
    SelectedOrganizationUnitComponent,
    ExtensibleTableComponent,
    OrganizationRolesModalBodyComponent,
    ModalComponent,
    ButtonComponent,
  ],
})
export class OrganizationRolesComponent extends AbstractOrganizationUnitComponent<IdentityRoleDto> {}
