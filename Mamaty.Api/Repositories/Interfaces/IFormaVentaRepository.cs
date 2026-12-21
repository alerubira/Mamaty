using Mamaty.Api.Models.Entities;

namespace Mamaty.Api.Repositories.Interfaces;

public interface IFormaVentaRepository
{
    Task<List<FormaVenta>> ObtenerTodasAsync();

    Task<FormaVenta?> ObtenerPorIdAsync(int id);

    Task<bool> ExisteNombreAsync(string nombre);

    Task<bool> ExisteOtraConNombreAsync(string nombre, int id);

    Task AgregarAsync(FormaVenta formaVenta);

    Task EliminarAsync(FormaVenta formaVenta);

    Task GuardarCambiosAsync();
}