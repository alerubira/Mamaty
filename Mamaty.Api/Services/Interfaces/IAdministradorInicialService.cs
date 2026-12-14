using Microsoft.AspNetCore.Identity;
namespace Mamaty.Api.Services.Interfaces;

public interface IAdministradorInicialService
{
    Task<IdentityResult> CrearAdministradorInicialAsync(
        string nombreUsuario,
        string correo,
        string contraseña);
}