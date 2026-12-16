
using Microsoft.AspNetCore.Identity;
using Mamaty.Api.Constants;
using Mamaty.Api.DTOs.Auth;
using Mamaty.Api.Results;
using Mamaty.Api.Services.Interfaces;
using System.Security.Claims;

namespace Mamaty.Api.Services;

public class AuthService : IAuthService
{
    private readonly UserManager<IdentityUser> _userManager;
    private readonly SignInManager<IdentityUser> _signInManager;

    public AuthService(
        UserManager<IdentityUser> userManager,
        SignInManager<IdentityUser> signInManager)
    {
        _userManager = userManager;
        _signInManager = signInManager;
    }

    public async Task<ResultadoOperacion<bool>> IniciarSesionAsync(
        LoginRequestDto dto)
    {
        // Buscar por correo o nombre de usuario.
        var usuario = await _userManager.FindByEmailAsync(
            dto.UsuarioCorreo);

        usuario ??= await _userManager.FindByNameAsync(
            dto.UsuarioCorreo);

        if (usuario == null)
        {
            return ResultadoOperacion<bool>.Fallido(
                "Usuario o contraseña incorrectos.");
        }

        // Validar contraseña y aplicar bloqueo por intentos fallidos.
        var resultado = await _signInManager.CheckPasswordSignInAsync(
            usuario,
            dto.Contraseña,
            lockoutOnFailure: true);

        if (!resultado.Succeeded)
        {
            return ResultadoOperacion<bool>.Fallido(
                "Usuario o contraseña incorrectos.");
        }

        // Comprobar que sea administrador.
        var esAdministrador = await _userManager.IsInRoleAsync(
            usuario,
            Roles.Administrador);

        if (!esAdministrador)
        {
            return ResultadoOperacion<bool>.Fallido(
                "Usuario o contraseña incorrectos.");
        }

        // Crear la sesión mediante la cookie de Identity.
        await _signInManager.SignInAsync(
            usuario,
            isPersistent: false);

        return ResultadoOperacion<bool>.Correcto(
            true,
            "Inicio de sesión correcto.");
    }

    public async Task<ResultadoOperacion<object>> ObtenerSesionAsync(
        ClaimsPrincipal usuarioActual)
    {
        var usuario = await _userManager.GetUserAsync(usuarioActual);

        if (usuario == null)
        {
            return ResultadoOperacion<object>.Fallido(
                "No existe una sesión activa.");
        }

        return ResultadoOperacion<object>.Correcto(
            new
            {
                autenticado = true,
                usuario = usuario.UserName,
                correo = usuario.Email
            });
    }

    public async Task<ResultadoOperacion<bool>> CerrarSesionAsync()
    {
        await _signInManager.SignOutAsync();

        return ResultadoOperacion<bool>.Correcto(
            true,
            "Sesión cerrada correctamente.");
    }
}