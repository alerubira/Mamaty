
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Mamaty.Api.Constants;
using Mamaty.Api.DTOs.Auth;
using Microsoft.AspNetCore.Antiforgery;

namespace Mamaty.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly UserManager<IdentityUser> _userManager;
    private readonly SignInManager<IdentityUser> _signInManager;
    private readonly IAntiforgery _antiforgery;

    public AuthController(
        UserManager<IdentityUser> userManager,
        SignInManager<IdentityUser> signInManager,
        IAntiforgery antiforgery)
    {
        _userManager = userManager;
        _signInManager = signInManager;
        _antiforgery = antiforgery;
    }

    [AllowAnonymous]
    [ValidateAntiForgeryToken]
    [HttpPost("login")]
    public async Task<IActionResult> Login(
        [FromBody] LoginRequestDto dto)
    {
        // Buscar por correo o nombre de usuario.
        var usuario = await _userManager.FindByEmailAsync(
            dto.UsuarioCorreo);

        usuario ??= await _userManager.FindByNameAsync(
            dto.UsuarioCorreo);

        if (usuario == null)
        {
            return Unauthorized(new
            {
                mensaje = "Usuario o contraseña incorrectos."
            });
        }

        // Validar contraseña y aplicar bloqueo por intentos fallidos.
        var resultado = await _signInManager.CheckPasswordSignInAsync(
            usuario,
            dto.Contraseña,
            lockoutOnFailure: true);

        if (!resultado.Succeeded)
        {
            return Unauthorized(new
            {
                mensaje = "Usuario o contraseña incorrectos."
            });
        }

        // Comprobar que sea administrador.
        var esAdministrador = await _userManager.IsInRoleAsync(
            usuario,
            Roles.Administrador);

        if (!esAdministrador)
        {
            return Unauthorized(new
            {
                mensaje = "Usuario o contraseña incorrectos."
            });
        }

        // Crear la sesión mediante la cookie de Identity.
        await _signInManager.SignInAsync(
            usuario,
            isPersistent: false);

        return Ok(new
        {
            mensaje = "Inicio de sesión correcto."
        });
    }

    [Authorize(Roles = Roles.Administrador)]
    [HttpGet("me")]
    public async Task<IActionResult> Me()
    {
        var usuario = await _userManager.GetUserAsync(User);

        if (usuario == null)
        {
            return Unauthorized(new
            {
                mensaje = "No existe una sesión activa."
            });
        }

        return Ok(new
        {
            autenticado = true,
            usuario = usuario.UserName,
            correo = usuario.Email
        });
    }

    [Authorize(Roles = Roles.Administrador)]
    [ValidateAntiForgeryToken]
    [HttpPost("logout")]
    public async Task<IActionResult> Logout()
    {
        await _signInManager.SignOutAsync();

        return Ok(new
        {
            mensaje = "Sesión cerrada correctamente."
        });
    }
    
    [AllowAnonymous]
    [HttpGet("csrf")]
    public IActionResult ObtenerTokenCsrf()
    {
        var tokens = _antiforgery.GetAndStoreTokens(HttpContext);

        Response.Headers.CacheControl = "no-store";

        return Ok(new
        {
            token = tokens.RequestToken
        });
    }

}
