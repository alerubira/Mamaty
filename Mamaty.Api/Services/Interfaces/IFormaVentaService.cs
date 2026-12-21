using Mamaty.Api.DTOs.FormasVenta;
using Mamaty.Api.Results;

namespace Mamaty.Api.Services.Interfaces;

public interface IFormaVentaService
{
    Task<ResultadoOperacion<List<FormaVentaRespuestaDto>>> ObtenerTodasAsync();

    Task<ResultadoOperacion<FormaVentaRespuestaDto>> ObtenerPorIdAsync(int id);

    Task<ResultadoOperacion<bool>> CrearAsync(FormaVentaDto dto);

    Task<ResultadoOperacion<bool>> ActualizarAsync(int id, FormaVentaDto dto);

    Task<ResultadoOperacion<bool>> EliminarAsync(int id);
}