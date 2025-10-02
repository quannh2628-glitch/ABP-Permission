using AbpPermission.Localization;
using Volo.Abp.AspNetCore.Mvc;

namespace AbpPermission.Controllers;

/* Inherit your controllers from this class.
 */
public abstract class AbpPermissionController : AbpControllerBase
{
    protected AbpPermissionController()
    {
        LocalizationResource = typeof(AbpPermissionResource);
    }
}
