
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using Mamaty.Api.Models.Entities;

namespace Mamaty.Api.Data;

public class MamatyDbContext : IdentityDbContext
{
    public MamatyDbContext(DbContextOptions<MamatyDbContext> options)
        : base(options)
    {
    }
    public DbSet<Categoria> Categorias { get; set; }
    public DbSet<FormaVenta> FormasVenta { get; set; }
}
