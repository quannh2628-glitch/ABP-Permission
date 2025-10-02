using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Blazorise;
using Microsoft.AspNetCore.Components;
using Microsoft.Extensions.Localization;
using Microsoft.JSInterop;
using Volo.Abp.Account.ExternalProviders;
using Volo.Abp.Account.Localization;
using Volo.Abp.AspNetCore.Components.Messages;
using Volo.Abp.AspNetCore.Components.Web;
using Volo.Abp.AspNetCore.Components.Web.Configuration;
using Volo.Abp.AspNetCore.Components.Web.Security;
using Volo.Abp.Features;
using Volo.Abp.Identity.Features;
using Volo.Abp.Identity.Localization;
using Volo.Abp.MultiTenancy;

namespace Volo.Abp.Account.Pro.Admin.Blazor.Pages.AccountAdminSettingGroup;

public partial class AccountAdminSettingManagementComponent
{
    [Inject]
    protected IAccountSettingsAppService AccountSettingsAppService { get; set; }

    [Inject]
    private ICurrentApplicationConfigurationCacheResetService CurrentApplicationConfigurationCacheResetService { get; set; }

    [Inject]
    protected IUiMessageService UiMessageService { get; set; }

    [Inject]
    protected IStringLocalizer<AccountResource> L { get; set; }

    [Inject]
    protected IStringLocalizer<IdentityResource> IdentityLocalizer { get; set; }

    [Inject]
    protected IFeatureChecker FeatureChecker { get; set; }

    [Inject]
    protected ICurrentTenant CurrentTenant { get; set; }

    [Inject]
    protected ILocalStorageService LocalStorageService { get; set; }

    [Inject]
    protected ApplicationConfigurationChangedService ApplicationConfigurationChangedService { get; set; }

    protected AccountSettingsViewModel Settings;

    protected string SelectedTab = "AccountSettingsGeneral";

    protected Dictionary<string, bool> ExternalProviderUseCustomSettings = new();

    protected Validations AccountCaptchaSettingsValidations;

    protected override async Task OnInitializedAsync()
    {
        Settings = new AccountSettingsViewModel
        {
            AccountSettings = await AccountSettingsAppService.GetAsync(),
            AccountRecaptchaSettings = await AccountSettingsAppService.GetRecaptchaAsync(),
            AccountExternalProviderSettings = await AccountSettingsAppService.GetExternalProviderAsync(),
            AccountIdleSettings = await AccountSettingsAppService.GetIdleAsync()
        };

        if (CurrentTenant.IsAvailable)
        {
            ExternalProviderUseCustomSettings = Settings.AccountExternalProviderSettings.ExternalProviders.ToDictionary(x => x.Name, x => x.UseCustomSettings);
        }

        if (await IdentityProTwoFactorBehaviourFeatureHelper.Get(FeatureChecker) == IdentityProTwoFactorBehaviour.Optional)
        {
            Settings.AccountTwoFactorSettings = await AccountSettingsAppService.GetTwoFactorAsync();
        }
    }

    public bool ShouldShowCaptchaSettings()
    {
        return Settings.AccountRecaptchaSettings != null &&
               (!CurrentTenant.IsAvailable ||
                Settings.AccountRecaptchaSettings.UseCaptchaOnLogin ||
                Settings.AccountRecaptchaSettings.UseCaptchaOnRegistration);
    }

    public bool ShouldShowExternalProviderSettings()
    {
        return (!CurrentTenant.IsAvailable && Settings.AccountExternalProviderSettings.ExternalProviders.Any())
               ||
               (CurrentTenant.IsAvailable && Settings.AccountExternalProviderSettings.ExternalProviders.Any(x => x.EnabledForTenantUser));
    }

    protected virtual async Task UpdateAccountSettings()
    {
        try
        {
            await AccountSettingsAppService.UpdateAsync(Settings.AccountSettings);

            await CurrentApplicationConfigurationCacheResetService.ResetAsync();

            await Notify.Success(L["SavedSuccessfully"]);
        }
        catch (Exception ex)
        {
            await HandleErrorAsync(ex);
        }
    }

    protected virtual async Task UpdateCaptchaSettings()
    {
        try
        {
            await AccountSettingsAppService.UpdateRecaptchaAsync(Settings.AccountRecaptchaSettings);

            await CurrentApplicationConfigurationCacheResetService.ResetAsync();

            await Notify.Success(L["SavedSuccessfully"]);
        }
        catch (Exception ex)
        {
            await HandleErrorAsync(ex);
        }
    }

    protected virtual async Task UpdateTwoFactorSettings()
    {
        try
        {
            await AccountSettingsAppService.UpdateTwoFactorAsync(Settings.AccountTwoFactorSettings);

            await CurrentApplicationConfigurationCacheResetService.ResetAsync();
            await Notify.Success(L["SavedSuccessfully"]);
        }
        catch (Exception ex)
        {
            await HandleErrorAsync(ex);
        }
    }

    protected virtual void OnExternalProviderUseCustomSettingsChanged(ExternalProviderSettings providerSetting, bool value)
    {
        ExternalProviderUseCustomSettings[providerSetting.Name] = value;
        providerSetting.RemovePropertyValue();
    }

    protected virtual async Task UpdateExternalProviderSettings()
    {
        try
        {
            var updateDto = new AccountExternalProviderSettingsDto
            {
                VerifyPasswordDuringExternalLogin = Settings.AccountExternalProviderSettings.VerifyPasswordDuringExternalLogin,
                ExternalProviders = Settings.AccountExternalProviderSettings.ExternalProviders.Select(x => new ExternalProviderSettings
                {
                    Enabled = x.Enabled,
                    Name = x.Name,
                    EnabledForTenantUser = x.EnabledForTenantUser,
                    UseCustomSettings = ExternalProviderUseCustomSettings.GetOrDefault(x.Name),
                    Properties = x.Properties,
                    SecretProperties = x.SecretProperties
                }).ToList()
            };

            await AccountSettingsAppService.UpdateExternalProviderAsync(updateDto);

            Settings.AccountExternalProviderSettings = await AccountSettingsAppService.GetExternalProviderAsync();

            if (CurrentTenant.IsAvailable)
            {
                ExternalProviderUseCustomSettings = Settings.AccountExternalProviderSettings.ExternalProviders.ToDictionary(x => x.Name, x => x.UseCustomSettings);
            }

            await Notify.Success(L["SavedSuccessfully"]);
        }
        catch (Exception ex)
        {
            await HandleErrorAsync(ex);
        }
    }

    protected virtual async Task UpdateIdleSettings()
    {
        try
        {
            if(Settings.AccountIdleSettings.IdleTimeoutMinutes <= 0)
            {
                await Message.Error(L["IdleTimeoutMinutesMustBeGreaterThanZero"]);
                return;
            }

            await AccountSettingsAppService.UpdateIdleAsync(Settings.AccountIdleSettings);
            await CurrentApplicationConfigurationCacheResetService.ResetAsync();
            await LocalStorageService.SetItemAsync("abp-idle-settings-identifier", Guid.NewGuid().ToString());
            if (!OperatingSystem.IsBrowser())
            {
                ApplicationConfigurationChangedService.NotifyChanged();
            }

            await Notify.Success(L["SavedSuccessfully"]);
        }
        catch (Exception ex)
        {
            await HandleErrorAsync(ex);
        }
    }
}

public class AccountSettingsViewModel
{
    public AccountSettingsDto AccountSettings { get; set; }

    public AccountTwoFactorSettingsDto AccountTwoFactorSettings { get; set; }

    public AccountRecaptchaSettingsDto AccountRecaptchaSettings { get; set; }

    public AccountExternalProviderSettingsDto AccountExternalProviderSettings { get; set; }

    public AccountIdleSettingsDto AccountIdleSettings { get; set; }
}
