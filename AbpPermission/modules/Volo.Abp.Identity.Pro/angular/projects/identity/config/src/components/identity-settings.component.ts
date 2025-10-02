import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import {
  NgbNav,
  NgbNavItem,
  NgbNavItemRole,
  NgbNavLink,
  NgbNavLinkBase,
  NgbNavContent,
  NgbNavOutlet,
} from '@ng-bootstrap/ng-bootstrap';
import { map } from 'rxjs/operators';
import { ConfigStateService, LocalizationPipe, SubscriptionService } from '@abp/ng.core';
import {
  IdentityPasswordPolicyComponent,
  IdentityLockoutComponent,
  IdentityVerificationComponent,
  IdentityUserProfileComponent,
  IdentitySessionsSettingComponent,
  IdentityExternalLoginSettingsComponent,
  IdentityLdapSettingsComponent,
} from './identity-setting-tabs/';

@Component({
  selector: 'abp-identity-settings',
  templateUrl: './identity-settings.component.html',
  providers: [SubscriptionService],
  imports: [
    NgbNav,
    NgbNavItem,
    NgbNavItemRole,
    NgbNavLink,
    NgbNavLinkBase,
    NgbNavContent,
    NgbNavOutlet,
    LocalizationPipe,
    AsyncPipe,
    IdentityPasswordPolicyComponent,
    IdentityLockoutComponent,
    IdentityVerificationComponent,
    IdentityUserProfileComponent,
    IdentitySessionsSettingComponent,
    IdentityExternalLoginSettingsComponent,
    IdentityLdapSettingsComponent,
  ],
})
export class IdentitySettingsComponent {
  externalLoginKey = 'Identity.EnableOAuthLogin';
  ldapLoginKey = 'Account.EnableLdapLogin';

  private readonly configState = inject(ConfigStateService);

  features$ = this.configState
    .getFeatures$([this.ldapLoginKey, this.externalLoginKey])
    .pipe(
      map(val =>
        Object.entries(val).reduce(
          (acc, [key, value]) => (value === 'true' ? [...acc, key] : acc),
          [],
        ),
      ),
    );

  submit() {}
}
