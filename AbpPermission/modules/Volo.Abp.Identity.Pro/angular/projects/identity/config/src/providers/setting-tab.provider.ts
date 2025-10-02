import { SettingTabsService } from '@abp/ng.setting-management/config';
import { inject, provideAppInitializer } from '@angular/core';
import { IdentitySettingsComponent } from '../components/identity-settings.component';
import { eIdentitySettingTabNames } from '../enums/setting-tab-names';

export const IDENTITY_SETTING_TAB_PROVIDERS = [
  provideAppInitializer(() => {
    configureSettingTabs();
  }),
];

export function configureSettingTabs() {
  const settingtabs = inject(SettingTabsService);
  settingtabs.add([
    {
      name: eIdentitySettingTabNames.IdentityManagement,
      order: 100,
      requiredPolicy: 'AbpIdentity.SettingManagement',
      component: IdentitySettingsComponent,
    },
  ]);
}
