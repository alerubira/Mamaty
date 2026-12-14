
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Mamaty.Api.Data;

namespace Mamaty.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class PruebaConexionController : ControllerBase
{
    private readonly MamatyDbContext _context;

    public PruebaConexionController(MamatyDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<IActionResult> Get()
    {
        bool conectado = await _context.Database.CanConnectAsync();

        if (!conectado)
            return StatusCode(500, "No se pudo conectar con MySQL.");

        return Ok("Conexión con MySQL establecida correctamente.");
    }
}
