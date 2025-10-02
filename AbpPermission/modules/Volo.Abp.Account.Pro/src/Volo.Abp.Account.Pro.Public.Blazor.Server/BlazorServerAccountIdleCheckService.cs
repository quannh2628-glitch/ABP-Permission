using System.Threading.Tasks;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Http;
using Volo.Abp.Account.Pro.Public.Blazor.Shared.Pages.Account.Idle;
using Volo.Abp.DependencyInjection;

namespace Volo.Abp.Account.Pro.Public.Blazor.Server;

public class BlazorServerAccountIdleCheckService : IAccountIdleCheckService, ITransientDependency
{
    private readonly IHttpContextAccessor _contextAccessor;

    public BlazorServerAccountIdleCheckService(IHttpContextAccessor contextAccessor)
    {
        _contextAccessor = contextAccessor;
    }

    public virtual Task<bool> IsEnabledAsync()
    {
        var httpContext = _contextAccessor.HttpContext;

        if (httpContext == null)
        {
            return Task.FromResult(false);
        }
        
        var user = httpContext.User;

        // Disable idle check for anonymous users.
        if (user.Identity == null || user.Identity.IsAuthenticated != true)
        {
            return Task.FromResult(false);
        }

        // Disable idle check for persistent logins.
        var authenticateResultFeature = httpContext.Features.Get<IAuthenticateResultFeature>();
        var isPersistent = authenticateResultFeature?.AuthenticateResult?.Properties?.IsPersistent ?? false;
        if (isPersistent)
        {
            return Task.FromResult(false);
        }

        // Check user.Identity.AuthenticationType or something else here to disable idle check for some case.

        return Task.FromResult(true);
    }
}