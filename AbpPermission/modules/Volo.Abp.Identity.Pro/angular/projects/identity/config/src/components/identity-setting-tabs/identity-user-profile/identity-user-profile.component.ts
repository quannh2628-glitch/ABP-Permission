import { Component, inject, OnInit } from '@angular/core';
import {
  UntypedFormBuilder,
  UntypedFormGroup,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { NgxValidateCoreModule } from '@ngx-validate/core';
import { finalize } from 'rxjs/operators';
import { ConfigStateService, LocalizationPipe, SubscriptionService } from '@abp/ng.core';
import { ButtonComponent, ToasterService } from '@abp/ng.theme.shared';
import type * as IdentitySettings from '../../../models/identity-settings';
import { IdentityConfigService } from '../../../services/identity-config.service';

@Component({
  selector: 'abp-identity-user-profile',
  templateUrl: './identity-user-profile.component.html',
  providers: [SubscriptionService],
  imports: [
    FormsModule,
    ReactiveFormsModule,
    NgxValidateCoreModule,
    LocalizationPipe,
    ButtonComponent,
  ],
})
export class IdentityUserProfileComponent implements OnInit {
  settings = {} as IdentitySettings.Settings;
  loading: boolean;
  identityUserProfileForm: UntypedFormGroup;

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
    const userSettings = this.settings?.user || ({} as IdentitySettings.User);

    this.identityUserProfileForm = this.fb.group({
      isUserNameUpdateEnabled: userSettings.isUserNameUpdateEnabled,
      isEmailUpdateEnabled: userSettings.isEmailUpdateEnabled,
    });
  }

  submit() {
    if (this.loading || this.identityUserProfileForm?.invalid) return;

    this.loading = true;
    this.identityConfigService
      .updateSettings({ ...this.settings, user: this.identityUserProfileForm.value })
      .pipe(
        finalize(() => {
          this.loading = false;
          this.configState.refreshAppState().subscribe();
        }),
      )
      .subscribe(() => this.toaster.success('AbpUi::SavedSuccessfully', null));
  }
}
