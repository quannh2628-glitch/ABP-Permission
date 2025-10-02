import { ModuleWithProviders, NgModule } from '@angular/core';
import { NgbDropdownModule, NgbNavModule } from '@ng-bootstrap/ng-bootstrap';
import { NgxValidateCoreModule } from '@ngx-validate/core';
import { CoreModule } from '@abp/ng.core';
import { ThemeSharedModule } from '@abp/ng.theme.shared';
import {
  IdentitySettingsComponent,
  MyLinkUsersModalComponent,
  IdentityExternalLoginSettingsComponent,
  IdentityLdapSettingsComponent,
  AuthorityDelegationModule,
  IdentitySessionsSettingComponent,
  IdentityPasswordPolicyComponent,
  IdentityLockoutComponent,
  IdentityVerificationComponent,
  IdentityUserProfileComponent,
} from './components';
import { provideIdentityConfig } from './providers';

const importsWithExports = [
  IdentitySettingsComponent,
  IdentityExternalLoginSettingsComponent,
  IdentityLdapSettingsComponent,
  MyLinkUsersModalComponent,
  IdentityPasswordPolicyComponent,
  IdentityLockoutComponent,
  IdentityVerificationComponent,
  IdentityUserProfileComponent,
];

@NgModule({
  imports: [
    CoreModule,
    ThemeSharedModule,
    NgbDropdownModule,
    NgbNavModule,
    NgxValidateCoreModule,
    AuthorityDelegationModule,
    IdentitySessionsSettingComponent,
    ...importsWithExports,
  ],
  exports: [...importsWithExports],
})
export class IdentityConfigModule {
  /**
   * @deprecated forRoot method is deprecated, use `provideIdentityConfig` *function* for config settings.
   */
  static forRoot(): ModuleWithProviders<IdentityConfigModule> {
    return {
      ngModule: IdentityConfigModule,
      providers: [provideIdentityConfig()],
    };
  }
}
