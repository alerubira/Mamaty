using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Mamaty.Api.Constants;
using Mamaty.Api.DTOs.FormasVenta;
using Mamaty.Api.Services.Interfaces;

namespace Mamaty.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize(Roles = Roles.Administrador)]
public class FormasVentaController : BaseController
{
    private readonly IFormaVentaService _formaVentaService;

    public FormasVentaController(IFormaVentaService formaVentaService)
    {
        _formaVentaService = formaVentaService;
    }

    [HttpGet]
    public async Task<IActionResult> ObtenerTodas()
    {
        var resultado = await _formaVentaService.ObtenerTodasAsync();

        return ProcesarResultado(resultado);
    }

    [HttpGet("{id:int}")]
    public async Task<IActionResult> ObtenerPorId(int id)
    {
        var resultado = await _formaVentaService.ObtenerPorIdAsync(id);

        return ProcesarResultado(resultado);
    }

    [HttpPost]
    public async Task<IActionResult> Crear(
        [FromBody] FormaVentaDto dto)
    {
        var resultado = await _formaVentaService.CrearAsync(dto);

        return ProcesarResultado(resultado);
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> Actualizar(
        int id,
        [FromBody] FormaVentaDto dto)
    {
        var resultado = await _formaVentaService.ActualizarAsync(id, dto);

        return ProcesarResultado(resultado);
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Eliminar(int id)
    {
        var resultado = await _formaVentaService.EliminarAsync(id);

        return ProcesarResultado(resultado);
    }
}