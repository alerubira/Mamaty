
using Mamaty.Api.DTOs.Categorias;
using Mamaty.Api.Results;

namespace Mamaty.Api.Services.Interfaces;

public interface ICategoriaService
{
    Task<ResultadoOperacion<List<CategoriaRespuestaDto>>> ObtenerTodasAsync();

    Task<ResultadoOperacion<CategoriaRespuestaDto>> ObtenerPorIdAsync(int id);

    Task<ResultadoOperacion<bool>> CrearAsync(CategoriaDto dto);

    Task<ResultadoOperacion<bool>> ActualizarAsync(int id, CategoriaDto dto);

    Task<ResultadoOperacion<bool>> EliminarAsync(int id);
}
