import { Component, inject, OnInit } from '@angular/core';
import {
  UntypedFormBuilder,
  UntypedFormGroup,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { NgxValidateCoreModule } from '@ngx-validate/core';
import { finalize, filter } from 'rxjs/operators';
import { ConfigStateService, LocalizationPipe, SubscriptionService } from '@abp/ng.core';
import { ButtonComponent, ToasterService } from '@abp/ng.theme.shared';
import type * as IdentitySettings from '../../../models/identity-settings';
import { IdentityConfigService } from '../../../services/identity-config.service';

@Component({
  selector: 'abp-identity-verification',
  templateUrl: './identity-verification.component.html',
  providers: [SubscriptionService],
  imports: [
    FormsModule,
    ReactiveFormsModule,
    NgxValidateCoreModule,
    LocalizationPipe,
    ButtonComponent,
  ],
})
export class IdentityVerificationComponent implements OnInit {
  settings = {} as IdentitySettings.Settings;
  loading: boolean;
  identityVerificationForm: UntypedFormGroup;

  doNotRequireConfirmedPhoneNumber = () => {
    this.identityVerificationForm.get('requireConfirmedPhoneNumber').setValue(false);
  };

  enablePhoneNumberConfirmation = () => {
    this.identityVerificationForm.get('enablePhoneNumberConfirmation').setValue(true);
  };

  protected readonly identityConfigService = inject(IdentityConfigService);
  protected readonly toaster = inject(ToasterService);
  protected readonly fb = inject(UntypedFormBuilder);
  protected readonly subscription = inject(SubscriptionService);
  protected readonly configState = inject(ConfigStateService);

  ngOnInit() {
    this.identityConfigService.getSettings().subscribe(settings => {
      this.settings = settings;
      this.buildForm();
      this.syncConfirmationOptions();
    });
  }

  buildForm() {
    const signInSettings = this.settings?.signIn || ({} as IdentitySettings.SignIn);

    this.identityVerificationForm = this.fb.group({
      requireConfirmedEmail: signInSettings.requireConfirmedEmail,
      enablePhoneNumberConfirmation: signInSettings.enablePhoneNumberConfirmation,
      requireConfirmedPhoneNumber: signInSettings.requireConfirmedPhoneNumber,
      requireEmailVerificationToRegister: signInSettings.requireEmailVerificationToRegister,
    });
  }

  syncConfirmationOptions() {
    this.subscription.addOne(
      this.identityVerificationForm
        .get('requireConfirmedPhoneNumber')
        .valueChanges.pipe(filter(Boolean)),
      this.enablePhoneNumberConfirmation,
    );

    this.subscription.addOne(
      this.identityVerificationForm
        .get('enablePhoneNumberConfirmation')
        .valueChanges.pipe(filter(value => !value)),
      this.doNotRequireConfirmedPhoneNumber,
    );
  }

  submit() {
    if (this.loading || this.identityVerificationForm?.invalid) return;

    this.loading = true;
    this.identityConfigService
      .updateSettings({ ...this.settings, signIn: this.identityVerificationForm.value })
      .pipe(
        finalize(() => {
          this.loading = false;
          this.configState.refreshAppState().subscribe();
        }),
      )
      .subscribe(() => this.toaster.success('AbpUi::SavedSuccessfully', null));
  }
}
