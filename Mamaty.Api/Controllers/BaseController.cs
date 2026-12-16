
using Microsoft.AspNetCore.Mvc;
using Mamaty.Api.Results;

namespace Mamaty.Api.Controllers;

[ApiController]
public abstract class BaseController : ControllerBase
{
    protected IActionResult ProcesarResultado<T>(
        ResultadoOperacion<T> resultado)
    {
        if (!resultado.Exito)
        {
            return BadRequest(resultado);
        }

        return Ok(resultado);
    }
}
