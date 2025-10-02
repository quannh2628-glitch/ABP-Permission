using System;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using AbpPermission.Data;
using Volo.Abp.DependencyInjection;

namespace AbpPermission.EntityFrameworkCore;

public class EntityFrameworkCoreAbpPermissionDbSchemaMigrator
    : IAbpPermissionDbSchemaMigrator, ITransientDependency
{
    private readonly IServiceProvider _serviceProvider;

    public EntityFrameworkCoreAbpPermissionDbSchemaMigrator(IServiceProvider serviceProvider)
    {
        _serviceProvider = serviceProvider;
    }

    public async Task MigrateAsync()
    {
        /* We intentionally resolving the AbpPermissionDbContext
         * from IServiceProvider (instead of directly injecting it)
         * to properly get the connection string of the current tenant in the
         * current scope.
         */

        await _serviceProvider
            .GetRequiredService<AbpPermissionDbContext>()
            .Database
            .MigrateAsync();
    }
}
