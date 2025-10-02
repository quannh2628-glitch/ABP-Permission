using System.Threading.Tasks;

namespace AbpPermission.Data;

public interface IAbpPermissionDbSchemaMigrator
{
    Task MigrateAsync();
}
