using Volo.Abp.Modularity;

namespace AbpPermission;

[DependsOn(
    typeof(AbpPermissionDomainModule),
    typeof(AbpPermissionTestBaseModule)
)]
public class AbpPermissionDomainTestModule : AbpModule
{

}
