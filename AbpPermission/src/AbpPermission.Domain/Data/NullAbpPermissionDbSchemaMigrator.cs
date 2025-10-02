using System.Threading.Tasks;
using Volo.Abp.DependencyInjection;

namespace AbpPermission.Data;

/* This is used if database provider does't define
 * IAbpPermissionDbSchemaMigrator implementation.
 */
public class NullAbpPermissionDbSchemaMigrator : IAbpPermissionDbSchemaMigrator, ITransientDependency
{
    public Task MigrateAsync()
    {
        return Task.CompletedTask;
    }
}
