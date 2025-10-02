using Microsoft.Extensions.Localization;
using AbpPermission.Localization;
using Volo.Abp.DependencyInjection;
using Volo.Abp.Ui.Branding;

namespace AbpPermission;

[Dependency(ReplaceServices = true)]
public class AbpPermissionBrandingProvider : DefaultBrandingProvider
{
    private IStringLocalizer<AbpPermissionResource> _localizer;

    public AbpPermissionBrandingProvider(IStringLocalizer<AbpPermissionResource> localizer)
    {
        _localizer = localizer;
    }

    public override string AppName => _localizer["AppName"];
}
