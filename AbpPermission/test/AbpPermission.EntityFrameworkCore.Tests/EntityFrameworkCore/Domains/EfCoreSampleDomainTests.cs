using AbpPermission.Samples;
using Xunit;

namespace AbpPermission.EntityFrameworkCore.Domains;

[Collection(AbpPermissionTestConsts.CollectionDefinitionName)]
public class EfCoreSampleDomainTests : SampleDomainTests<AbpPermissionEntityFrameworkCoreTestModule>
{

}
