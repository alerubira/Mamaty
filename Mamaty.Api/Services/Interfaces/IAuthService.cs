
using Mamaty.Api.DTOs.Auth;
using Mamaty.Api.Results;

namespace Mamaty.Api.Services.Interfaces;

public interface IAuthService
{
    Task<ResultadoOperacion<bool>> IniciarSesionAsync(
        LoginRequestDto dto);

    Task<ResultadoOperacion<object>> ObtenerSesionAsync(
        System.Security.Claims.ClaimsPrincipal usuarioActual);

    Task<ResultadoOperacion<bool>> CerrarSesionAsync();
}
