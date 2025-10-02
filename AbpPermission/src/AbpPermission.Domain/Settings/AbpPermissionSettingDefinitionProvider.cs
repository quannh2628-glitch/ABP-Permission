using Volo.Abp.Settings;

namespace AbpPermission.Settings;

public class AbpPermissionSettingDefinitionProvider : SettingDefinitionProvider
{
    public override void Define(ISettingDefinitionContext context)
    {
        //Define your own settings here. Example:
        //context.Add(new SettingDefinition(AbpPermissionSettings.MySetting1));
    }
}
