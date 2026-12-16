
using Mamaty.Api.Results;

namespace Mamaty.Api.Services.Interfaces;

public interface IAdministradorInicialService
{
    Task<ResultadoOperacion<bool>> CrearAdministradorInicialAsync(
        string nombreUsuario,
        string correo,
        string contraseña);
}
