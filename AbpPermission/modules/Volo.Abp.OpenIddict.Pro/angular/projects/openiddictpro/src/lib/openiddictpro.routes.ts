import { Provider } from '@angular/core';
import { Routes } from '@angular/router';
import {
  RouterOutletComponent,
  authGuard,
  permissionGuard,
  ReplaceableRouteContainerComponent,
  ReplaceableComponents,
} from '@abp/ng.core';
import { ApplicationsComponent, ScopesComponent } from './components';
import { eOpenIddictProComponents } from './enums';
import { OpenIddictProConfigOptions } from './models';
import { openIddictProExtensionsResolver } from './resolvers';
import { ApplicationsService, ScopesService } from './services';
import {
  OPENIDDICT_PRO_ENTITY_ACTION_CONTRIBUTORS,
  OPENIDDICT_PRO_TOOLBAR_ACTION_CONTRIBUTORS,
  OPENIDDICT_PRO_ENTITY_PROP_CONTRIBUTORS,
  OPENIDDICT_PRO_CREATE_FORM_PROP_CONTRIBUTORS,
  OPENIDDICT_PRO_EDIT_FORM_PROP_CONTRIBUTORS,
} from './tokens';

const openIddictProProviders = [ApplicationsService, ScopesService];
export function createRoutes(config: OpenIddictProConfigOptions = {}): Routes {
  return [
    { path: '', redirectTo: 'Applications', pathMatch: 'full' },
    {
      path: '',
      component: RouterOutletComponent,
      providers: [...openIddictProProviders, provideOpenIddictProContributors(config)],
      canActivate: [authGuard, permissionGuard],
      resolve: [openIddictProExtensionsResolver],
      children: [
        {
          path: 'Applications',
          component: ReplaceableRouteContainerComponent,
          data: {
            requiredPolicy: 'OpenIddictPro.Application',
            replaceableComponent: {
              key: eOpenIddictProComponents.Applications,
              defaultComponent: ApplicationsComponent,
            } as ReplaceableComponents.RouteData<ApplicationsComponent>,
          },
          title: 'AbpOpenIddict::Applications',
        },
        {
          path: 'Scopes',
          component: ReplaceableRouteContainerComponent,
          data: {
            requiredPolicy: 'OpenIddictPro.Scopes',
            replaceableComponent: {
              key: eOpenIddictProComponents.Scopes,
              defaultComponent: ScopesComponent,
            } as ReplaceableComponents.RouteData<ScopesComponent>,
          },
          title: 'AbpOpenIddict::Scopes',
        },
      ],
    },
  ];
}

function provideOpenIddictProContributors(options: OpenIddictProConfigOptions = {}): Provider[] {
  return [
    {
      provide: OPENIDDICT_PRO_ENTITY_ACTION_CONTRIBUTORS,
      useValue: options.entityActionContributors,
    },
    {
      provide: OPENIDDICT_PRO_TOOLBAR_ACTION_CONTRIBUTORS,
      useValue: options.toolbarActionContributors,
    },
    {
      provide: OPENIDDICT_PRO_ENTITY_PROP_CONTRIBUTORS,
      useValue: options.entityPropContributors,
    },
    {
      provide: OPENIDDICT_PRO_CREATE_FORM_PROP_CONTRIBUTORS,
      useValue: options.createFormPropContributors,
    },
    {
      provide: OPENIDDICT_PRO_EDIT_FORM_PROP_CONTRIBUTORS,
      useValue: options.editFormPropContributors,
    },
  ];
}
