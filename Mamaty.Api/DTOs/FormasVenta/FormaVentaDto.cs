
using System.ComponentModel.DataAnnotations;
using Mamaty.Api.Constants;

namespace Mamaty.Api.DTOs.FormasVenta;

public class FormaVentaDto
{
    [Required(ErrorMessage = "El nombre es obligatorio.")]
    [StringLength(LimitesTexto.FormaVenta.Nombre, ErrorMessage = "El nombre no puede superar los 50 caracteres.")]
    public string Nombre { get; set; } = string.Empty;

    [StringLength(LimitesTexto.FormaVenta.Descripcion, ErrorMessage = "La descripción no puede superar los 200 caracteres.")]
    public string? Descripcion { get; set; }

    public bool Activa { get; set; } = true;
}
