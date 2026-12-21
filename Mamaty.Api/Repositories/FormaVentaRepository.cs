using Microsoft.EntityFrameworkCore;
using Mamaty.Api.Data;
using Mamaty.Api.Models.Entities;
using Mamaty.Api.Repositories.Interfaces;

namespace Mamaty.Api.Repositories;

public class FormaVentaRepository : IFormaVentaRepository
{
    private readonly MamatyDbContext _context;

    public FormaVentaRepository(MamatyDbContext context)
    {
        _context = context;
    }

    public async Task<List<FormaVenta>> ObtenerTodasAsync()
    {
        return await _context.FormasVenta
            .AsNoTracking()
            .OrderBy(f => f.Nombre)
            .ToListAsync();
    }

    public async Task<FormaVenta?> ObtenerPorIdAsync(int id)
    {
        return await _context.FormasVenta
            .FirstOrDefaultAsync(f => f.Id == id);
    }

    public async Task<bool> ExisteNombreAsync(string nombre)
    {
        return await _context.FormasVenta
            .AnyAsync(f => f.Nombre == nombre);
    }

    public async Task<bool> ExisteOtraConNombreAsync(
        string nombre,
        int id)
    {
        return await _context.FormasVenta
            .AnyAsync(f => f.Nombre == nombre && f.Id != id);
    }

    public async Task AgregarAsync(FormaVenta formaVenta)
    {
        await _context.FormasVenta.AddAsync(formaVenta);
    }

    public Task EliminarAsync(FormaVenta formaVenta)
    {
        _context.FormasVenta.Remove(formaVenta);

        return Task.CompletedTask;
    }

    public async Task GuardarCambiosAsync()
    {
        await _context.SaveChangesAsync();
    }
}