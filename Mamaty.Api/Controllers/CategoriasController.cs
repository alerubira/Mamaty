
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Mamaty.Api.Constants;
using Mamaty.Api.Controllers;
using Mamaty.Api.DTOs.Categorias;
using Mamaty.Api.Services.Interfaces;

namespace Mamaty.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize(Roles = Roles.Administrador)]
public class CategoriasController : BaseController
{
    private readonly ICategoriaService _categoriaService;

    public CategoriasController(ICategoriaService categoriaService)
    {
        _categoriaService = categoriaService;
    }

    [HttpGet]
    public async Task<IActionResult> ObtenerTodas()
    {
        var resultado = await _categoriaService.ObtenerTodasAsync();

        return ProcesarResultado(resultado);
    }

    [HttpGet("{id:int}")]
    public async Task<IActionResult> ObtenerPorId(int id)
    {
        var resultado = await _categoriaService.ObtenerPorIdAsync(id);

        return ProcesarResultado(resultado);
    }

    [HttpPost]
    public async Task<IActionResult> Crear(
        [FromBody] CategoriaDto dto)
    {
        var resultado = await _categoriaService.CrearAsync(dto);

        return ProcesarResultado(resultado);
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> Actualizar(
        int id,
        [FromBody] CategoriaDto dto)
    {
        var resultado = await _categoriaService.ActualizarAsync(id, dto);

        return ProcesarResultado(resultado);
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Eliminar(int id)
    {
        var resultado = await _categoriaService.EliminarAsync(id);

        return ProcesarResultado(resultado);
    }
}