
using Mamaty.Api.Models.Entities;

namespace Mamaty.Api.Repositories.Interfaces;

public interface ICategoriaRepository
{
    Task<List<Categoria>> ObtenerTodasAsync();

    Task<Categoria?> ObtenerPorIdAsync(int id);

    Task<bool> ExisteNombreAsync(string nombre);

    Task<bool> ExisteOtraConNombreAsync(string nombre, int id);

    Task AgregarAsync(Categoria categoria);

    Task EliminarAsync(Categoria categoria);

    Task GuardarCambiosAsync();
}
