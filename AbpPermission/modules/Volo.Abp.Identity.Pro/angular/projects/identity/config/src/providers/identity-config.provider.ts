import {
  OPEN_MY_LINK_USERS_MODAL,
  OPEN_AUTHORITY_DELEGATION_MODAL,
} from '@volo/abp.commercial.ng.ui/config';
import { Injector, makeEnvironmentProviders, inject, provideAppInitializer } from '@angular/core';
import { IDENTITY_ROUTE_PROVIDERS, IDENTITY_SETTING_TAB_PROVIDERS } from './';
import { LinkLoginHandler } from '../handlers/link-login.handler';
import { openMyLinkUsersFactory, openAuthorityDelegationFactory } from '../utils/factories';

export function provideIdentityConfig() {
  return makeEnvironmentProviders([
    IDENTITY_ROUTE_PROVIDERS,
    IDENTITY_SETTING_TAB_PROVIDERS,
    { provide: OPEN_MY_LINK_USERS_MODAL, useFactory: openMyLinkUsersFactory, deps: [Injector] },
    {
      provide: OPEN_AUTHORITY_DELEGATION_MODAL,
      useFactory: openAuthorityDelegationFactory,
      deps: [Injector],
    },
    provideAppInitializer(() => {
      inject(LinkLoginHandler);
    }),
  ]);
}
