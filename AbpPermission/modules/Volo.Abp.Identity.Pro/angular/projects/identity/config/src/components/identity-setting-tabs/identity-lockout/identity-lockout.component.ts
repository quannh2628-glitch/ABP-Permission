import { Component, inject, OnInit } from '@angular/core';
import { NgxValidateCoreModule } from '@ngx-validate/core';
import {
  UntypedFormBuilder,
  UntypedFormGroup,
  Validators,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { finalize } from 'rxjs/operators';
import { ConfigStateService, LocalizationPipe, SubscriptionService } from '@abp/ng.core';
import { ButtonComponent, ToasterService } from '@abp/ng.theme.shared';
import { IdentityConfigService } from '../../../services/identity-config.service';
import type * as IdentitySettings from '../../../models/identity-settings';

const { required } = Validators;

@Component({
  selector: 'abp-identity-lockout',
  templateUrl: './identity-lockout.component.html',
  providers: [SubscriptionService],
  imports: [
    FormsModule,
    ReactiveFormsModule,
    NgxValidateCoreModule,
    LocalizationPipe,
    ButtonComponent,
  ],
})
export class IdentityLockoutComponent implements OnInit {
  settings = {} as IdentitySettings.Settings;
  loading: boolean;
  identityLockoutForm: UntypedFormGroup;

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
    const lockoutSettings = this.settings?.lockout || ({} as IdentitySettings.Lockout);

    this.identityLockoutForm = this.fb.group({
      allowedForNewUsers: lockoutSettings.allowedForNewUsers,
      lockoutDuration: [lockoutSettings.lockoutDuration, [required]],
      maxFailedAccessAttempts: [lockoutSettings.maxFailedAccessAttempts, [required]],
    });
  }

  submit() {
    if (this.loading || this.identityLockoutForm?.invalid) return;

    this.loading = true;
    this.identityConfigService
      .updateSettings({ ...this.settings, lockout: this.identityLockoutForm.value })
      .pipe(
        finalize(() => {
          this.loading = false;
          this.configState.refreshAppState().subscribe();
        }),
      )
      .subscribe(() => this.toaster.success('AbpUi::SavedSuccessfully', null));
  }
}
