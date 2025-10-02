using AbpPermission.Books;
using Xunit;

namespace AbpPermission.EntityFrameworkCore.Applications.Books;

[Collection(AbpPermissionTestConsts.CollectionDefinitionName)]
public class EfCoreBookAppService_Tests : BookAppService_Tests<AbpPermissionEntityFrameworkCoreTestModule>
{

}