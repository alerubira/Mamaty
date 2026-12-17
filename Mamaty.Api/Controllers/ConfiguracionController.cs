using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Mamaty.Api.Constants;
using Mamaty.Api.Services.Interfaces;

namespace Mamaty.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize(Roles = Roles.Administrador)]
public class ConfiguracionController : BaseController
{
    private readonly IConstantesService _constantesService;

    public ConfiguracionController(IConstantesService constantesService)
    {
        _constantesService = constantesService;
    }

    [HttpGet("constantes")]
    public IActionResult ObtenerConstantes()
    {
        return ProcesarResultado(
            _constantesService.ObtenerConstantes()
        );
    }
}