
using System.ComponentModel.DataAnnotations;
using Mamaty.Api.Constants;

namespace Mamaty.Api.DTOs.Categorias;

public class CategoriaDto
{
    [Required(ErrorMessage = "El nombre es obligatorio.")]
    [StringLength(LimitesTexto.Categoria.Nombre, ErrorMessage = "El nombre no puede superar los 100 caracteres.")]
    public string Nombre { get; set; } = string.Empty;

    [StringLength(LimitesTexto.Categoria.Descripcion, ErrorMessage = "La descripción no puede superar los 500 caracteres.")]
    public string? Descripcion { get; set; }

    public bool Activa { get; set; } = true;
}