
using Microsoft.EntityFrameworkCore;
using Mamaty.Api.Data;
using Mamaty.Api.Models.Entities;
using Mamaty.Api.Repositories.Interfaces;

namespace Mamaty.Api.Repositories;

public class CategoriaRepository : ICategoriaRepository
{
    private readonly MamatyDbContext _context;

    public CategoriaRepository(MamatyDbContext context)
    {
        _context = context;
    }

    public async Task<List<Categoria>> ObtenerTodasAsync()
    {
        return await _context.Categorias
            .AsNoTracking()
            .OrderBy(c => c.Nombre)
            .ToListAsync();
    }

    public async Task<Categoria?> ObtenerPorIdAsync(int id)
    {
        return await _context.Categorias
            .FirstOrDefaultAsync(c => c.Id == id);
    }

    public async Task<bool> ExisteNombreAsync(string nombre)
    {
        return await _context.Categorias
            .AnyAsync(c => c.Nombre == nombre);
    }

    public async Task<bool> ExisteOtraConNombreAsync(
        string nombre,
        int id)
    {
        return await _context.Categorias
            .AnyAsync(c => c.Nombre == nombre && c.Id != id);
    }

    public async Task AgregarAsync(Categoria categoria)
    {
        await _context.Categorias.AddAsync(categoria);
    }

    public Task EliminarAsync(Categoria categoria)
    {
        _context.Categorias.Remove(categoria);

        return Task.CompletedTask;
    }

    public async Task GuardarCambiosAsync()
    {
        await _context.SaveChangesAsync();
    }
}
