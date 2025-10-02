using Volo.Abp.Modularity;

namespace AbpPermission;

public abstract class AbpPermissionApplicationTestBase<TStartupModule> : AbpPermissionTestBase<TStartupModule>
    where TStartupModule : IAbpModule
{

}
