using AbpPermission.Localization;
using Volo.Abp.Authorization.Permissions;
using Volo.Abp.Localization;
using Volo.Abp.MultiTenancy;

namespace AbpPermission.Permissions;

public class AbpPermissionPermissionDefinitionProvider : PermissionDefinitionProvider
{
    public override void Define(IPermissionDefinitionContext context)
    {
        var myGroup = context.AddGroup(AbpPermissionPermissions.GroupName);

        myGroup.AddPermission(AbpPermissionPermissions.Dashboard.Host, L("Permission:Dashboard"), MultiTenancySides.Host);
        myGroup.AddPermission(AbpPermissionPermissions.Dashboard.Tenant, L("Permission:Dashboard"), MultiTenancySides.Tenant);

        var booksPermission = myGroup.AddPermission(AbpPermissionPermissions.Books.Default, L("Permission:Books"));
        booksPermission.AddChild(AbpPermissionPermissions.Books.Create, L("Permission:Books.Create"));
        booksPermission.AddChild(AbpPermissionPermissions.Books.Edit, L("Permission:Books.Edit"));
        booksPermission.AddChild(AbpPermissionPermissions.Books.Delete, L("Permission:Books.Delete"));
        //Define your own permissions here. Example:
        //myGroup.AddPermission(AbpPermissionPermissions.MyPermission1, L("Permission:MyPermission1"));
    }

    private static LocalizableString L(string name)
    {
        return LocalizableString.Create<AbpPermissionResource>(name);
    }
}
