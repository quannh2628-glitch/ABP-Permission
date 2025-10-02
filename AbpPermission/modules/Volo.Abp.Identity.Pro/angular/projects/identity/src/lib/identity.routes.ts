import { Provider } from '@angular/core';
import { Routes } from '@angular/router';
import {
  RouterOutletComponent,
  authGuard,
  permissionGuard,
  ReplaceableRouteContainerComponent,
  ReplaceableComponents,
} from '@abp/ng.core';
import {
  RolesComponent,
  UsersComponent,
  ClaimsComponent,
  OrganizationUnitsComponent,
  SecurityLogsComponent,
} from './components';
import { eIdentityComponents } from './enums';
import { IdentityConfigOptions } from './models';
import { identityExtensionsResolver } from './resolvers';
import {
  IDENTITY_ENTITY_ACTION_CONTRIBUTORS,
  IDENTITY_TOOLBAR_ACTION_CONTRIBUTORS,
  IDENTITY_ENTITY_PROP_CONTRIBUTORS,
  IDENTITY_CREATE_FORM_PROP_CONTRIBUTORS,
  IDENTITY_EDIT_FORM_PROP_CONTRIBUTORS,
} from './tokens';

export function createRoutes(config: IdentityConfigOptions = {}): Routes {
  return [
    { path: '', redirectTo: 'roles', pathMatch: 'full' },
    {
      path: '',
      component: RouterOutletComponent,
      providers: provideIdentityContributors(config),
      canActivate: [authGuard, permissionGuard],
      resolve: [identityExtensionsResolver],
      children: [
        {
          path: 'roles',
          component: ReplaceableRouteContainerComponent,
          data: {
            requiredPolicy: 'AbpIdentity.Roles',
            replaceableComponent: {
              key: eIdentityComponents.Roles,
              defaultComponent: RolesComponent,
            } as ReplaceableComponents.RouteData<RolesComponent>,
          },
          title: 'AbpIdentity::Roles',
        },
        {
          path: 'users',
          component: ReplaceableRouteContainerComponent,
          data: {
            requiredPolicy: 'AbpIdentity.Users',
            replaceableComponent: {
              key: eIdentityComponents.Users,
              defaultComponent: UsersComponent,
            } as ReplaceableComponents.RouteData<UsersComponent>,
          },
          title: 'AbpIdentity::Users',
        },
        {
          path: 'claim-types',
          component: ReplaceableRouteContainerComponent,
          data: {
            requiredPolicy: 'AbpIdentity.ClaimTypes',
            replaceableComponent: {
              key: eIdentityComponents.Claims,
              defaultComponent: ClaimsComponent,
            } as ReplaceableComponents.RouteData<ClaimsComponent>,
          },
          title: 'AbpIdentity::ClaimTypes',
        },
        {
          path: 'organization-units',
          component: ReplaceableRouteContainerComponent,
          data: {
            requiredPolicy: 'AbpIdentity.OrganizationUnits',
            replaceableComponent: {
              key: eIdentityComponents.OrganizationUnits,
              defaultComponent: OrganizationUnitsComponent,
            } as ReplaceableComponents.RouteData<OrganizationUnitsComponent>,
          },
          title: 'AbpIdentity::OrganizationUnits',
        },
        {
          path: 'security-logs',
          component: ReplaceableRouteContainerComponent,
          data: {
            requiredPolicy: 'AbpIdentity.SecurityLogs',
            replaceableComponent: {
              key: eIdentityComponents.SecurityLogs,
              defaultComponent: SecurityLogsComponent,
            } as ReplaceableComponents.RouteData<SecurityLogsComponent>,
          },
          title: 'AbpIdentity::SecurityLogs',
        },
      ],
    },
  ];
}

function provideIdentityContributors(options: IdentityConfigOptions = {}): Provider[] {
  return [
    {
      provide: IDENTITY_ENTITY_ACTION_CONTRIBUTORS,
      useValue: options.entityActionContributors,
    },
    {
      provide: IDENTITY_TOOLBAR_ACTION_CONTRIBUTORS,
      useValue: options.toolbarActionContributors,
    },
    {
      provide: IDENTITY_ENTITY_PROP_CONTRIBUTORS,
      useValue: options.entityPropContributors,
    },
    {
      provide: IDENTITY_CREATE_FORM_PROP_CONTRIBUTORS,
      useValue: options.createFormPropContributors,
    },
    {
      provide: IDENTITY_EDIT_FORM_PROP_CONTRIBUTORS,
      useValue: options.editFormPropContributors,
    },
  ];
}
