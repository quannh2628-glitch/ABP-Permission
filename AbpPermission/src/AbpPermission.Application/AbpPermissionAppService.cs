using AbpPermission.Localization;
using Volo.Abp.Application.Services;

namespace AbpPermission;

/* Inherit your application services from this class.
 */
public abstract class AbpPermissionAppService : ApplicationService
{
    protected AbpPermissionAppService()
    {
        LocalizationResource = typeof(AbpPermissionResource);
    }
}
