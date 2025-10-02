using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Localization;
using Volo.Abp.OpenIddict.Localization;

namespace Volo.Abp.OpenIddict.Applications.Dtos;

public class ApplicationTokenLifetimeDto : IValidatableObject
{
    public double? AccessTokenLifetime { get; set; }

    public double? AuthorizationCodeLifetime  { get; set; }

    public double? DeviceCodeLifetime  { get; set; }

    public double? IdentityTokenLifetime { get; set; }

    public double? RefreshTokenLifetime { get; set; }

    public double? UserCodeLifetime { get; set; }

    public double? RequestTokenLifetime { get; set; }

    public IEnumerable<ValidationResult> Validate(ValidationContext validationContext)
    {
        var localizer = validationContext.GetRequiredService<IStringLocalizer<AbpOpenIddictResource>>();

        if (AccessTokenLifetime < TimeSpan.MinValue.TotalSeconds | AccessTokenLifetime > TimeSpan.MaxValue.TotalSeconds)
        {
            yield return new ValidationResult(localizer["The value '{0}' is invalid.", localizer["AccessTokenLifetime"]], new[] {nameof(AccessTokenLifetime)});
        }

        if (AuthorizationCodeLifetime < TimeSpan.MinValue.TotalSeconds | AuthorizationCodeLifetime > TimeSpan.MaxValue.TotalSeconds)
        {
            yield return new ValidationResult(localizer["The value '{0}' is invalid.", localizer["AuthorizationCodeLifetime"]], new[] {nameof(AuthorizationCodeLifetime)});
        }

        if (DeviceCodeLifetime < TimeSpan.MinValue.TotalSeconds | DeviceCodeLifetime > TimeSpan.MaxValue.TotalSeconds)
        {
            yield return new ValidationResult(localizer["The value '{0}' is invalid.", localizer["DeviceCodeLifetime"]], new[] {nameof(DeviceCodeLifetime)});
        }

        if (IdentityTokenLifetime < TimeSpan.MinValue.TotalSeconds | IdentityTokenLifetime > TimeSpan.MaxValue.TotalSeconds)
        {
            yield return new ValidationResult(localizer["The value '{0}' is invalid.", localizer["IdentityTokenLifetime"]], new[] {nameof(IdentityTokenLifetime)});
        }

        if (RefreshTokenLifetime < TimeSpan.MinValue.TotalSeconds | RefreshTokenLifetime > TimeSpan.MaxValue.TotalSeconds)
        {
            yield return new ValidationResult(localizer["The value '{0}' is invalid.", localizer["RefreshTokenLifetime"]], new[] {nameof(RefreshTokenLifetime)});
        }

        if (UserCodeLifetime < TimeSpan.MinValue.TotalSeconds | UserCodeLifetime > TimeSpan.MaxValue.TotalSeconds)
        {
            yield return new ValidationResult(localizer["The value '{0}' is invalid.", localizer["UserCodeLifetime"]], new[] {nameof(UserCodeLifetime)});
        }

        if (RequestTokenLifetime < TimeSpan.MinValue.TotalSeconds | RequestTokenLifetime > TimeSpan.MaxValue.TotalSeconds)
        {
            yield return new ValidationResult(localizer["The value '{0}' is invalid.", localizer["RequestTokenLifetime"]], new[] {nameof(RequestTokenLifetime)});
        }
    }
}
