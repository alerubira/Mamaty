
namespace Mamaty.Api.DTOs.Configuracion;

public class ConstantesDto
{
    public CategoriaConstantesDto Categorias { get; set; } = new();
}

public class CategoriaConstantesDto
{
    public int Nombre { get; set; }
    public int Descripcion { get; set; }
}
