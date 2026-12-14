
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace Mamaty.Api.Data;

public class MamatyDbContext : IdentityDbContext
{
    public MamatyDbContext(DbContextOptions<MamatyDbContext> options)
        : base(options)
    {
    }
}
