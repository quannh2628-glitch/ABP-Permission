using Xunit;

namespace AbpPermission.EntityFrameworkCore;

[CollectionDefinition(AbpPermissionTestConsts.CollectionDefinitionName)]
public class AbpPermissionEntityFrameworkCoreCollection : ICollectionFixture<AbpPermissionEntityFrameworkCoreFixture>
{

}
