using AbpPermission.Samples;
using Xunit;

namespace AbpPermission.EntityFrameworkCore.Applications;

[Collection(AbpPermissionTestConsts.CollectionDefinitionName)]
public class EfCoreSampleAppServiceTests : SampleAppServiceTests<AbpPermissionEntityFrameworkCoreTestModule>
{

}
