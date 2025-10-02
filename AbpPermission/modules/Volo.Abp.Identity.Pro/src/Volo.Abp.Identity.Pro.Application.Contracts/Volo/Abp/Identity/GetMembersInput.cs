using Volo.Abp.Application.Dtos;

namespace Volo.Abp.Identity;

public class GetMembersInput : PagedAndSortedResultRequestDto
{
    public string Filter { get; set; }
}