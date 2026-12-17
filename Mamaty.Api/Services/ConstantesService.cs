using Mamaty.Api.Constants;
using Mamaty.Api.DTOs.Configuracion;
using Mamaty.Api.Results;
using Mamaty.Api.Services.Interfaces;

namespace Mamaty.Api.Services;

public class ConstantesService : IConstantesService
{
    public ResultadoOperacion<ConstantesDto> ObtenerConstantes()
    {
        var constantes = new ConstantesDto
        {
            Categorias = new CategoriaConstantesDto
            {
                Nombre = LimitesTexto.Categoria.Nombre,
                Descripcion = LimitesTexto.Categoria.Descripcion
            }
        };

        return ResultadoOperacion<ConstantesDto>.Correcto(
            constantes,
            "Constantes obtenidas correctamente."
        );
    }
}