using Volo.Abp.Modularity;

namespace AbpPermission;

/* Inherit from this class for your domain layer tests. */
public abstract class AbpPermissionDomainTestBase<TStartupModule> : AbpPermissionTestBase<TStartupModule>
    where TStartupModule : IAbpModule
{

}
