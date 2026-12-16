
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Antiforgery;
using Microsoft.AspNetCore.Mvc;
using Mamaty.Api.Constants;
using Mamaty.Api.Controllers;
using Mamaty.Api.DTOs.Auth;
using Mamaty.Api.Services.Interfaces;

namespace Mamaty.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : BaseController
{
    private readonly IAuthService _authService;
    private readonly IAntiforgery _antiforgery;

    public AuthController(
        IAuthService authService,
        IAntiforgery antiforgery)
    {
        _authService = authService;
        _antiforgery = antiforgery;
    }

    [AllowAnonymous]
    [ValidateAntiForgeryToken]
    [HttpPost("login")]
    public async Task<IActionResult> Login(
        [FromBody] LoginRequestDto dto)
    {
        var resultado = await _authService.IniciarSesionAsync(dto);

        return ProcesarResultado(resultado);
    }

    [Authorize(Roles = Roles.Administrador)]
    [HttpGet("me")]
    public async Task<IActionResult> Me()
    {
        var resultado = await _authService.ObtenerSesionAsync(User);

        return ProcesarResultado(resultado);
    }

    [Authorize(Roles = Roles.Administrador)]
    [ValidateAntiForgeryToken]
    [HttpPost("logout")]
    public async Task<IActionResult> Logout()
    {
        var resultado = await _authService.CerrarSesionAsync();

        return ProcesarResultado(resultado);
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
