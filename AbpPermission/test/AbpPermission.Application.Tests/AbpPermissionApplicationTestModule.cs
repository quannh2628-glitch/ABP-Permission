using Volo.Abp.Modularity;

namespace AbpPermission;

[DependsOn(
    typeof(AbpPermissionApplicationModule),
    typeof(AbpPermissionDomainTestModule)
)]
public class AbpPermissionApplicationTestModule : AbpModule
{

}
