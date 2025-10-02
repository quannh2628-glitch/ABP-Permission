import { Component, inject, OnInit } from '@angular/core';
import {
  UntypedFormBuilder,
  UntypedFormGroup,
  Validators,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { NgxValidateCoreModule } from '@ngx-validate/core';
import { finalize } from 'rxjs/operators';
import { ConfigStateService, LocalizationPipe, SubscriptionService } from '@abp/ng.core';
import { ButtonComponent, ToasterService } from '@abp/ng.theme.shared';
import type * as IdentitySettings from '../../../models/identity-settings';
import { IdentityConfigService } from '../../../services/identity-config.service';

const { required, max, min } = Validators;

@Component({
  selector: 'abp-identity-password-policy',
  templateUrl: './identity-password-policy.component.html',
  providers: [SubscriptionService],
  imports: [
    FormsModule,
    ReactiveFormsModule,
    NgxValidateCoreModule,
    LocalizationPipe,
    ButtonComponent,
  ],
})
export class IdentityPasswordPolicyComponent implements OnInit {
  settings = {} as IdentitySettings.Settings;
  loading: boolean;
  identityPasswordPolicyForm: UntypedFormGroup;

  protected readonly identityConfigService = inject(IdentityConfigService);
  protected readonly toaster = inject(ToasterService);
  protected readonly fb = inject(UntypedFormBuilder);
  protected readonly subscription = inject(SubscriptionService);
  protected readonly configState = inject(ConfigStateService);

  ngOnInit() {
    this.identityConfigService.getSettings().subscribe(settings => {
      this.settings = settings;
      this.buildForm();
    });
  }

  buildForm() {
    const passwordSettings = this.settings?.password || ({} as IdentitySettings.Password);
    this.identityPasswordPolicyForm = this.fb.group({
      requiredLength: [passwordSettings.requiredLength, [required, max(32), min(2)]],
      requiredUniqueChars: [passwordSettings.requiredUniqueChars, [required, max(32), min(1)]],
      requireNonAlphanumeric: passwordSettings.requireNonAlphanumeric,
      requireLowercase: passwordSettings.requireLowercase,
      requireUppercase: passwordSettings.requireUppercase,
      requireDigit: passwordSettings.requireDigit,
      forceUsersToPeriodicallyChangePassword:
        passwordSettings.forceUsersToPeriodicallyChangePassword,
      passwordChangePeriodDays: [passwordSettings.passwordChangePeriodDays, [required, min(0)]],
    });
  }

  submit() {
    if (this.loading || this.identityPasswordPolicyForm?.invalid) return;

    this.loading = true;
    this.identityConfigService
      .updateSettings({ ...this.settings, password: this.identityPasswordPolicyForm.value })
      .pipe(
        finalize(() => {
          this.loading = false;
          this.configState.refreshAppState().subscribe();
        }),
      )
      .subscribe(() => this.toaster.success('AbpUi::SavedSuccessfully', null));
  }
}
