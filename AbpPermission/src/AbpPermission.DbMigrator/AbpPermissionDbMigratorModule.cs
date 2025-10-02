using AbpPermission.EntityFrameworkCore;
using Volo.Abp.Autofac;
using Volo.Abp.Modularity;

namespace AbpPermission.DbMigrator;

[DependsOn(
    typeof(AbpAutofacModule),
    typeof(AbpPermissionEntityFrameworkCoreModule),
    typeof(AbpPermissionApplicationContractsModule)
)]
public class AbpPermissionDbMigratorModule : AbpModule
{
}
