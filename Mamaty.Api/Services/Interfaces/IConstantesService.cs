using Mamaty.Api.DTOs.Configuracion;
using Mamaty.Api.Results;

namespace Mamaty.Api.Services.Interfaces;

public interface IConstantesService
{
    ResultadoOperacion<ConstantesDto> ObtenerConstantes();
}