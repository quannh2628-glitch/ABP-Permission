using Volo.Abp.Modularity;

namespace Volo.Abp.OpenIddict;

[DependsOn(
    typeof(AbpOpenIddictProDomainSharedModule),
    typeof(AbpOpenIddictDomainModule)
)]
public class AbpOpenIddictProDomainModule : AbpModule
{
    public override void OnApplicationInitialization(ApplicationInitializationContext context)
    {
        LicenseChecker.Check<AbpOpenIddictProDomainModule>(context);
    }
}
